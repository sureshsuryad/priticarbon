from django.conf import settings
from django.db import models
from django.db.models import Q, Sum
from django.urls import reverse


class Account(models.Model):
    """A registry account. Every user gets one; it holds credits."""

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="account"
    )
    organization = models.CharField(max_length=200, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.organization or self.user.get_username()

    # --- balances ---------------------------------------------------------
    def balance(self, batch):
        """Credits of `batch` this account holds (including any listed for sale)."""
        received = (
            LedgerEntry.objects.filter(batch=batch, to_account=self).aggregate(
                t=Sum("quantity")
            )["t"]
            or 0
        )
        sent = (
            LedgerEntry.objects.filter(batch=batch, from_account=self).aggregate(
                t=Sum("quantity")
            )["t"]
            or 0
        )
        return received - sent

    def listed(self, batch):
        """Credits of `batch` currently offered on the marketplace."""
        return (
            self.listings.filter(batch=batch, active=True).aggregate(
                t=Sum("quantity")
            )["t"]
            or 0
        )

    def available(self, batch):
        """Credits of `batch` free to transfer, retire or list."""
        return self.balance(batch) - self.listed(batch)

    def holdings(self):
        """List of (batch, balance, listed) for every batch with a positive balance."""
        batch_ids = (
            LedgerEntry.objects.filter(Q(to_account=self) | Q(from_account=self))
            .values_list("batch_id", flat=True)
            .distinct()
        )
        rows = []
        for batch in CreditBatch.objects.filter(id__in=batch_ids).select_related(
            "project"
        ):
            bal = self.balance(batch)
            if bal > 0:
                rows.append((batch, bal, self.listed(batch)))
        return rows

    def total_retired(self):
        return (
            LedgerEntry.objects.filter(
                from_account=self, kind=LedgerEntry.Kind.RETIRE
            ).aggregate(t=Sum("quantity"))["t"]
            or 0
        )


class Project(models.Model):
    class ProjectType(models.TextChoices):
        FORESTRY = "forestry", "Forestry & land use"
        RENEWABLE = "renewable", "Renewable energy"
        COOKSTOVES = "cookstoves", "Clean cookstoves"
        METHANE = "methane", "Methane capture"
        BLUE_CARBON = "blue_carbon", "Blue carbon"
        REMOVAL = "removal", "Engineered removal"
        OTHER = "other", "Other"

    class Status(models.TextChoices):
        SUBMITTED = "submitted", "Submitted"
        VERIFIED = "verified", "Verified"
        REJECTED = "rejected", "Rejected"

    developer = models.ForeignKey(
        Account, on_delete=models.PROTECT, related_name="projects"
    )
    name = models.CharField(max_length=200)
    description = models.TextField()
    project_type = models.CharField(max_length=20, choices=ProjectType.choices)
    country = models.CharField(max_length=100)
    methodology = models.CharField(
        max_length=200, help_text="Standard / methodology used to quantify reductions."
    )
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.SUBMITTED
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.name

    def get_absolute_url(self):
        return reverse("project_detail", args=[self.pk])

    @property
    def is_verified(self):
        return self.status == self.Status.VERIFIED

    def total_issued(self):
        return self.batches.aggregate(t=Sum("quantity"))["t"] or 0

    def total_retired(self):
        return (
            LedgerEntry.objects.filter(
                batch__project=self, kind=LedgerEntry.Kind.RETIRE
            ).aggregate(t=Sum("quantity"))["t"]
            or 0
        )


class CreditBatch(models.Model):
    """A block of credits issued to a verified project for one vintage year.

    1 credit = 1 tonne of CO2e reduced or removed.
    """

    project = models.ForeignKey(
        Project, on_delete=models.PROTECT, related_name="batches"
    )
    vintage = models.PositiveIntegerField()
    quantity = models.PositiveIntegerField()
    serial_prefix = models.CharField(max_length=60, unique=True, editable=False)
    issued_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-issued_at"]
        verbose_name_plural = "credit batches"

    def __str__(self):
        return f"{self.serial_prefix} ({self.quantity} tCO2e)"


class LedgerEntry(models.Model):
    """Append-only record of every credit movement. Balances derive from it."""

    class Kind(models.TextChoices):
        ISSUE = "issue", "Issuance"
        TRANSFER = "transfer", "Transfer"
        RETIRE = "retire", "Retirement"

    batch = models.ForeignKey(
        CreditBatch, on_delete=models.PROTECT, related_name="entries"
    )
    kind = models.CharField(max_length=10, choices=Kind.choices)
    from_account = models.ForeignKey(
        Account,
        null=True,
        blank=True,
        on_delete=models.PROTECT,
        related_name="outgoing",
    )
    to_account = models.ForeignKey(
        Account,
        null=True,
        blank=True,
        on_delete=models.PROTECT,
        related_name="incoming",
    )
    quantity = models.PositiveIntegerField()
    price_per_tonne = models.DecimalField(
        max_digits=10, decimal_places=2, null=True, blank=True
    )
    beneficiary = models.CharField(
        max_length=200, blank=True, help_text="On whose behalf credits were retired."
    )
    note = models.CharField(max_length=300, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at", "-id"]
        verbose_name_plural = "ledger entries"
        constraints = [
            models.CheckConstraint(
                condition=Q(quantity__gt=0), name="ledger_quantity_positive"
            ),
        ]

    def __str__(self):
        return f"{self.get_kind_display()} {self.quantity} of {self.batch.serial_prefix}"

    def get_absolute_url(self):
        if self.kind == self.Kind.RETIRE:
            return reverse("retirement_certificate", args=[self.pk])
        return reverse("project_detail", args=[self.batch.project_id])


class Listing(models.Model):
    """Credits offered for sale on the marketplace."""

    seller = models.ForeignKey(
        Account, on_delete=models.PROTECT, related_name="listings"
    )
    batch = models.ForeignKey(
        CreditBatch, on_delete=models.PROTECT, related_name="listings"
    )
    quantity = models.PositiveIntegerField(help_text="Credits still for sale.")
    price_per_tonne = models.DecimalField(max_digits=10, decimal_places=2)
    active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["price_per_tonne", "created_at"]

    def __str__(self):
        return f"{self.quantity} × {self.batch.serial_prefix} @ {self.price_per_tonne}"
