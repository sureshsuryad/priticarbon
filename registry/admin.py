from django.contrib import admin, messages

from .models import Account, CreditBatch, LedgerEntry, Listing, Project


@admin.register(Account)
class AccountAdmin(admin.ModelAdmin):
    list_display = ("user", "organization", "created_at")
    search_fields = ("user__username", "organization")


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("name", "developer", "project_type", "country", "status")
    list_filter = ("status", "project_type")
    search_fields = ("name", "country")
    actions = ["mark_verified", "mark_rejected"]

    @admin.action(description="Mark selected projects as verified")
    def mark_verified(self, request, queryset):
        n = queryset.update(status=Project.Status.VERIFIED)
        self.message_user(request, f"{n} project(s) verified.", messages.SUCCESS)

    @admin.action(description="Mark selected projects as rejected")
    def mark_rejected(self, request, queryset):
        n = queryset.update(status=Project.Status.REJECTED)
        self.message_user(request, f"{n} project(s) rejected.", messages.WARNING)


class ReadOnlyAdmin(admin.ModelAdmin):
    """Credits must move through registry.services so the ledger stays consistent."""

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(CreditBatch)
class CreditBatchAdmin(ReadOnlyAdmin):
    list_display = ("serial_prefix", "project", "vintage", "quantity", "issued_at")
    list_filter = ("vintage",)


@admin.register(LedgerEntry)
class LedgerEntryAdmin(ReadOnlyAdmin):
    list_display = ("created_at", "kind", "batch", "from_account", "to_account", "quantity")
    list_filter = ("kind",)


@admin.register(Listing)
class ListingAdmin(ReadOnlyAdmin):
    list_display = ("batch", "seller", "quantity", "price_per_tonne", "active")
    list_filter = ("active",)
