from decimal import Decimal

from django.contrib.auth.models import User
from django.test import TestCase

from registry import services
from registry.models import LedgerEntry, Project
from registry.services import CreditError


def make_account(name):
    return User.objects.create_user(name, password="pw-12345-xyz").account


class ServiceTests(TestCase):
    def setUp(self):
        self.dev = make_account("dev")
        self.buyer = make_account("buyer")
        self.project = Project.objects.create(
            developer=self.dev,
            name="Mangrove Restoration",
            description="Restoring mangroves.",
            project_type=Project.ProjectType.BLUE_CARBON,
            country="India",
            methodology="VM0033",
            status=Project.Status.VERIFIED,
        )
        self.batch = services.issue_credits(self.project, 2025, 1000)

    def test_issue_credits_to_developer(self):
        self.assertEqual(self.dev.balance(self.batch), 1000)
        self.assertEqual(self.batch.serial_prefix, f"PC-{self.project.pk:05d}-2025-001")
        second = services.issue_credits(self.project, 2025, 10)
        self.assertTrue(second.serial_prefix.endswith("-002"))

    def test_cannot_issue_to_unverified_project(self):
        self.project.status = Project.Status.SUBMITTED
        self.project.save()
        with self.assertRaises(CreditError):
            services.issue_credits(self.project, 2025, 10)

    def test_transfer_moves_balance(self):
        services.transfer(self.dev, self.buyer, self.batch, 300)
        self.assertEqual(self.dev.balance(self.batch), 700)
        self.assertEqual(self.buyer.balance(self.batch), 300)

    def test_cannot_overspend(self):
        with self.assertRaises(CreditError):
            services.transfer(self.dev, self.buyer, self.batch, 1001)
        with self.assertRaises(CreditError):
            services.retire(self.buyer, self.batch, 1, "Someone")

    def test_retire_removes_credits_for_good(self):
        entry = services.retire(self.dev, self.batch, 100, "Acme Ltd", "2025 offset")
        self.assertEqual(entry.kind, LedgerEntry.Kind.RETIRE)
        self.assertEqual(self.dev.balance(self.batch), 900)
        self.assertEqual(self.dev.total_retired(), 100)
        self.assertEqual(self.project.total_retired(), 100)

    def test_retire_needs_beneficiary(self):
        with self.assertRaises(CreditError):
            services.retire(self.dev, self.batch, 1, "  ")

    def test_listed_credits_are_reserved(self):
        services.create_listing(self.dev, self.batch, 800, Decimal("12.50"))
        self.assertEqual(self.dev.available(self.batch), 200)
        with self.assertRaises(CreditError):
            services.transfer(self.dev, self.buyer, self.batch, 201)
        with self.assertRaises(CreditError):
            services.create_listing(self.dev, self.batch, 201, Decimal("10"))

    def test_buy_from_listing(self):
        listing = services.create_listing(self.dev, self.batch, 500, Decimal("15.00"))
        entry = services.buy(listing, self.buyer, 200)
        listing.refresh_from_db()
        self.assertEqual(listing.quantity, 300)
        self.assertTrue(listing.active)
        self.assertEqual(entry.price_per_tonne, Decimal("15.00"))
        self.assertEqual(self.buyer.balance(self.batch), 200)
        self.assertEqual(self.dev.balance(self.batch), 800)
        self.assertEqual(self.dev.available(self.batch), 500)

        services.buy(listing, self.buyer, 300)
        listing.refresh_from_db()
        self.assertFalse(listing.active)
        self.assertEqual(self.dev.available(self.batch), 500)

    def test_buy_rules(self):
        listing = services.create_listing(self.dev, self.batch, 50, Decimal("15.00"))
        with self.assertRaises(CreditError):
            services.buy(listing, self.dev, 1)  # own listing
        with self.assertRaises(CreditError):
            services.buy(listing, self.buyer, 51)  # more than listed
        services.cancel_listing(listing, self.dev)
        with self.assertRaises(CreditError):
            services.buy(listing, self.buyer, 1)  # cancelled
        self.assertEqual(self.dev.available(self.batch), 1000)

    def test_failed_buy_rolls_back(self):
        listing = services.create_listing(self.dev, self.batch, 50, Decimal("15.00"))
        with self.assertRaises(CreditError):
            services.buy(listing, self.buyer, 51)
        listing.refresh_from_db()
        self.assertEqual(listing.quantity, 50)

    def test_only_seller_can_cancel(self):
        listing = services.create_listing(self.dev, self.batch, 50, Decimal("15.00"))
        with self.assertRaises(CreditError):
            services.cancel_listing(listing, self.buyer)
