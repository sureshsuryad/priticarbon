from django import forms
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.models import User

from .models import CreditBatch, Project


class SignUpForm(UserCreationForm):
    organization = forms.CharField(max_length=200, required=False)

    class Meta(UserCreationForm.Meta):
        model = User
        fields = ("username", "email")


class ProjectForm(forms.ModelForm):
    class Meta:
        model = Project
        fields = ["name", "description", "project_type", "country", "methodology"]
        widgets = {"description": forms.Textarea(attrs={"rows": 5})}


class IssueForm(forms.Form):
    vintage = forms.IntegerField(min_value=1990, max_value=2100)
    quantity = forms.IntegerField(min_value=1, label="Quantity (tCO2e)")


class BatchChoiceForm(forms.Form):
    """Base for forms acting on one of the user's batches."""

    batch = forms.ModelChoiceField(queryset=CreditBatch.objects.none())
    quantity = forms.IntegerField(min_value=1)

    def __init__(self, *args, account, **kwargs):
        super().__init__(*args, **kwargs)
        ids = [b.pk for b, _bal, _listed in account.holdings()]
        self.fields["batch"].queryset = CreditBatch.objects.filter(
            pk__in=ids
        ).select_related("project")
        self.fields["batch"].empty_label = None
        self.fields["batch"].label_from_instance = lambda b: (
            f"{b.serial_prefix} — {b.project.name} "
            f"(available: {account.available(b)})"
        )


class TransferForm(BatchChoiceForm):
    recipient = forms.CharField(label="Recipient username")
    note = forms.CharField(max_length=300, required=False)

    def clean_recipient(self):
        username = self.cleaned_data["recipient"]
        try:
            return User.objects.get(username=username).account
        except User.DoesNotExist:
            raise forms.ValidationError("No user with that username.")


class RetireForm(BatchChoiceForm):
    beneficiary = forms.CharField(
        max_length=200, help_text="Person or organization claiming the reduction."
    )
    reason = forms.CharField(max_length=300, required=False)


class ListingForm(BatchChoiceForm):
    price_per_tonne = forms.DecimalField(
        min_value=0.01, max_digits=10, decimal_places=2, label="Price per tonne (USD)"
    )


class BuyForm(forms.Form):
    quantity = forms.IntegerField(min_value=1)
