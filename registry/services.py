"""Credit operations. All movements of credits go through these functions.

Each runs in a transaction and locks the account rows it reads balances from
(on databases that support SELECT ... FOR UPDATE), so two concurrent requests
cannot spend the same credits twice.
"""

from decimal import Decimal

from django.db import transaction

from .models import Account, CreditBatch, LedgerEntry, Listing, Project


class CreditError(Exception):
    """Raised when an operation is not allowed (bad state, not enough credits)."""


def _lock(account):
    return Account.objects.select_for_update().get(pk=account.pk)


def _require_positive(quantity):
    if quantity is None or quantity <= 0:
        raise CreditError("Quantity must be a positive whole number.")


def _require_available(account, batch, quantity):
    available = account.available(batch)
    if quantity > available:
        raise CreditError(
            f"Only {available} credits of {batch.serial_prefix} are available."
        )


@transaction.atomic
def issue_credits(project, vintage, quantity):
    """Issue a new batch to a verified project's developer."""
    _require_positive(quantity)
    project = Project.objects.select_for_update().get(pk=project.pk)
    if not project.is_verified:
        raise CreditError("Credits can only be issued to verified projects.")
    seq = project.batches.filter(vintage=vintage).count() + 1
    batch = CreditBatch.objects.create(
        project=project,
        vintage=vintage,
        quantity=quantity,
        serial_prefix=f"PC-{project.pk:05d}-{vintage}-{seq:03d}",
    )
    LedgerEntry.objects.create(
        batch=batch,
        kind=LedgerEntry.Kind.ISSUE,
        to_account=project.developer,
        quantity=quantity,
        note="Initial issuance",
    )
    return batch


@transaction.atomic
def transfer(sender, recipient, batch, quantity, price_per_tonne=None, note=""):
    _require_positive(quantity)
    if sender.pk == recipient.pk:
        raise CreditError("Cannot transfer credits to yourself.")
    sender = _lock(sender)
    _require_available(sender, batch, quantity)
    return LedgerEntry.objects.create(
        batch=batch,
        kind=LedgerEntry.Kind.TRANSFER,
        from_account=sender,
        to_account=recipient,
        quantity=quantity,
        price_per_tonne=price_per_tonne,
        note=note,
    )


@transaction.atomic
def retire(account, batch, quantity, beneficiary, reason=""):
    """Permanently retire credits to claim the emission reduction."""
    _require_positive(quantity)
    if not beneficiary.strip():
        raise CreditError("A beneficiary is required to retire credits.")
    account = _lock(account)
    _require_available(account, batch, quantity)
    return LedgerEntry.objects.create(
        batch=batch,
        kind=LedgerEntry.Kind.RETIRE,
        from_account=account,
        quantity=quantity,
        beneficiary=beneficiary.strip(),
        note=reason,
    )


@transaction.atomic
def create_listing(seller, batch, quantity, price_per_tonne):
    _require_positive(quantity)
    if price_per_tonne is None or Decimal(price_per_tonne) <= 0:
        raise CreditError("Price must be greater than zero.")
    seller = _lock(seller)
    _require_available(seller, batch, quantity)
    return Listing.objects.create(
        seller=seller, batch=batch, quantity=quantity, price_per_tonne=price_per_tonne
    )


@transaction.atomic
def cancel_listing(listing, account):
    listing = Listing.objects.select_for_update().get(pk=listing.pk)
    if listing.seller_id != account.pk:
        raise CreditError("You can only cancel your own listings.")
    listing.active = False
    listing.save(update_fields=["active"])
    return listing


@transaction.atomic
def buy(listing, buyer, quantity):
    """Buy credits from a listing. Payment is out of scope; the price is recorded."""
    _require_positive(quantity)
    listing = Listing.objects.select_for_update().get(pk=listing.pk)
    if not listing.active:
        raise CreditError("This listing is no longer active.")
    if listing.seller_id == buyer.pk:
        raise CreditError("You cannot buy your own listing.")
    if quantity > listing.quantity:
        raise CreditError(f"Only {listing.quantity} credits are left in this listing.")

    seller = _lock(listing.seller)
    # The listed credits are reserved; release them for this sale first.
    listing.quantity -= quantity
    if listing.quantity == 0:
        listing.active = False
    listing.save(update_fields=["quantity", "active"])
    if seller.balance(listing.batch) - seller.listed(listing.batch) < 0:
        raise CreditError("The seller no longer holds these credits.")

    return LedgerEntry.objects.create(
        batch=listing.batch,
        kind=LedgerEntry.Kind.TRANSFER,
        from_account=seller,
        to_account=buyer,
        quantity=quantity,
        price_per_tonne=listing.price_per_tonne,
        note=f"Marketplace purchase (listing #{listing.pk})",
    )
