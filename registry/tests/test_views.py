from decimal import Decimal

from django.contrib.auth.models import User
from django.test import TestCase
from django.urls import reverse

from registry import services
from registry.models import LedgerEntry, Listing, Project


class ViewTests(TestCase):
    def setUp(self):
        self.dev_user = User.objects.create_user("dev", password="pw-12345-xyz")
        self.buyer_user = User.objects.create_user("buyer", password="pw-12345-xyz")
        self.staff = User.objects.create_user("staff", password="pw-12345-xyz", is_staff=True)
        self.project = Project.objects.create(
            developer=self.dev_user.account,
            name="Solar Farm",
            description="A solar farm.",
            project_type=Project.ProjectType.RENEWABLE,
            country="Kenya",
            methodology="AMS-I.D",
        )

    def test_public_pages_render(self):
        for name in ["home", "project_list", "marketplace", "login", "signup"]:
            self.assertEqual(self.client.get(reverse(name)).status_code, 200, name)

    def test_signup_creates_account(self):
        resp = self.client.post(
            reverse("signup"),
            {
                "username": "newbie",
                "email": "n@example.com",
                "organization": "Green Co",
                "password1": "a-Strong-pass-123",
                "password2": "a-Strong-pass-123",
            },
        )
        self.assertRedirects(resp, reverse("dashboard"))
        self.assertEqual(User.objects.get(username="newbie").account.organization, "Green Co")

    def test_unverified_project_hidden_from_public(self):
        url = reverse("project_detail", args=[self.project.pk])
        self.assertEqual(self.client.get(url).status_code, 404)
        self.client.force_login(self.dev_user)
        self.assertEqual(self.client.get(url).status_code, 200)

    def test_project_create(self):
        self.client.force_login(self.dev_user)
        resp = self.client.post(
            reverse("project_create"),
            {
                "name": "Cookstoves",
                "description": "Efficient stoves.",
                "project_type": "cookstoves",
                "country": "Ghana",
                "methodology": "GS TPDDTEC",
            },
        )
        project = Project.objects.get(name="Cookstoves")
        self.assertRedirects(resp, project.get_absolute_url())
        self.assertEqual(project.status, Project.Status.SUBMITTED)

    def test_staff_verify_and_issue(self):
        verify = reverse("project_set_status", args=[self.project.pk, "verified"])
        issue = reverse("project_issue", args=[self.project.pk])
        self.client.force_login(self.dev_user)
        self.client.post(verify)
        self.project.refresh_from_db()
        self.assertEqual(self.project.status, Project.Status.SUBMITTED)

        self.client.force_login(self.staff)
        self.client.post(verify)
        self.client.post(issue, {"vintage": 2024, "quantity": 500})
        self.project.refresh_from_db()
        self.assertTrue(self.project.is_verified)
        self.assertEqual(self.project.total_issued(), 500)

    def test_full_trade_and_retire_flow(self):
        self.project.status = Project.Status.VERIFIED
        self.project.save()
        batch = services.issue_credits(self.project, 2024, 100)

        self.client.force_login(self.dev_user)
        self.client.post(
            reverse("listing_create"),
            {"batch": batch.pk, "quantity": 40, "price_per_tonne": "9.99"},
        )
        listing = Listing.objects.get()
        self.assertEqual(listing.price_per_tonne, Decimal("9.99"))

        self.client.force_login(self.buyer_user)
        resp = self.client.post(reverse("listing_buy", args=[listing.pk]), {"quantity": 40})
        self.assertRedirects(resp, reverse("dashboard"))
        self.assertEqual(self.buyer_user.account.balance(batch), 40)

        resp = self.client.post(
            reverse("retire"),
            {"batch": batch.pk, "quantity": 25, "beneficiary": "Buyer Inc", "reason": ""},
        )
        entry = LedgerEntry.objects.get(kind=LedgerEntry.Kind.RETIRE)
        self.assertRedirects(resp, reverse("retirement_certificate", args=[entry.pk]))
        cert = self.client.get(resp.url)
        self.assertContains(cert, "Buyer Inc")
        self.assertContains(self.client.get(reverse("dashboard")), batch.serial_prefix)

    def test_overspend_shows_form_error(self):
        self.project.status = Project.Status.VERIFIED
        self.project.save()
        batch = services.issue_credits(self.project, 2024, 10)
        self.client.force_login(self.dev_user)
        resp = self.client.post(
            reverse("transfer"),
            {"batch": batch.pk, "quantity": 11, "recipient": "buyer", "note": ""},
        )
        self.assertEqual(resp.status_code, 200)
        self.assertContains(resp, "Only 10 credits")
