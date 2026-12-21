from decimal import Decimal

from django.contrib.auth.models import User
from django.core.management.base import BaseCommand

from registry import services
from registry.models import Project

PASSWORD = "demo-pass-123"

PROJECTS = [
    ("Sundarbans Mangrove Restoration", "blue_carbon", "India", "VM0033", 2024, 5000, "18.00"),
    ("Rift Valley Solar", "renewable", "Kenya", "AMS-I.D", 2025, 12000, "6.50"),
    ("Clean Cookstoves Ghana", "cookstoves", "Ghana", "GS TPDDTEC", 2024, 3000, "11.25"),
]


class Command(BaseCommand):
    help = "Load demo users, verified projects, credits and listings."

    def handle(self, *args, **options):
        if User.objects.filter(username="developer").exists():
            self.stdout.write("Demo data already loaded.")
            return
        User.objects.create_superuser("admin", "", PASSWORD)
        dev = User.objects.create_user("developer", password=PASSWORD)
        dev.account.organization = "Priti Climate Projects"
        dev.account.save()
        buyer = User.objects.create_user("buyer", password=PASSWORD)
        buyer.account.organization = "Acme Corp"
        buyer.account.save()

        for name, ptype, country, method, vintage, qty, price in PROJECTS:
            project = Project.objects.create(
                developer=dev.account,
                name=name,
                description=f"{name} is a demo project in {country}.",
                project_type=ptype,
                country=country,
                methodology=method,
                status=Project.Status.VERIFIED,
            )
            batch = services.issue_credits(project, vintage, qty)
            services.create_listing(dev.account, batch, qty // 2, Decimal(price))

        Project.objects.create(
            developer=dev.account,
            name="Highland Reforestation (pending)",
            description="Awaiting verification.",
            project_type="forestry",
            country="Peru",
            methodology="VM0047",
        )
        self.stdout.write(self.style.SUCCESS(
            f"Demo data loaded. Log in as admin / developer / buyer, password: {PASSWORD}"
        ))
