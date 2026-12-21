from django.contrib import messages
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.contrib.admin.views.decorators import staff_member_required
from django.db.models import Sum
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST

from . import services
from .forms import (
    BuyForm,
    IssueForm,
    ListingForm,
    ProjectForm,
    RetireForm,
    SignUpForm,
    TransferForm,
)
from .models import CreditBatch, LedgerEntry, Listing, Project
from .services import CreditError


def home(request):
    stats = {
        "projects": Project.objects.filter(status=Project.Status.VERIFIED).count(),
        "issued": CreditBatch.objects.aggregate(t=Sum("quantity"))["t"] or 0,
        "retired": LedgerEntry.objects.filter(kind=LedgerEntry.Kind.RETIRE).aggregate(
            t=Sum("quantity")
        )["t"]
        or 0,
        "listings": Listing.objects.filter(active=True).count(),
    }
    recent_retirements = LedgerEntry.objects.filter(
        kind=LedgerEntry.Kind.RETIRE
    ).select_related("batch__project")[:5]
    return render(
        request,
        "registry/home.html",
        {"stats": stats, "recent_retirements": recent_retirements},
    )


def signup(request):
    form = SignUpForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        user = form.save()
        user.account.organization = form.cleaned_data["organization"]
        user.account.save()
        login(request, user)
        messages.success(request, "Welcome to PritiCarbon!")
        return redirect("dashboard")
    return render(request, "registration/signup.html", {"form": form})


@login_required
def dashboard(request):
    account = request.user.account
    activity = (
        LedgerEntry.objects.filter(from_account=account)
        | LedgerEntry.objects.filter(to_account=account)
    ).select_related("batch__project", "from_account", "to_account")[:20]
    return render(
        request,
        "registry/dashboard.html",
        {
            "account": account,
            "holdings": account.holdings(),
            "projects": account.projects.all(),
            "listings": account.listings.filter(active=True).select_related(
                "batch__project"
            ),
            "activity": activity,
            "total_retired": account.total_retired(),
        },
    )


# --- projects ---------------------------------------------------------------


def project_list(request):
    projects = Project.objects.filter(status=Project.Status.VERIFIED)
    project_type = request.GET.get("type")
    if project_type:
        projects = projects.filter(project_type=project_type)
    return render(
        request,
        "registry/project_list.html",
        {
            "projects": projects,
            "types": Project.ProjectType.choices,
            "current_type": project_type,
        },
    )


def project_detail(request, pk):
    project = get_object_or_404(Project, pk=pk)
    is_owner = (
        request.user.is_authenticated and project.developer_id == request.user.account.pk
    )
    if not project.is_verified and not (is_owner or request.user.is_staff):
        return render(request, "registry/not_found.html", status=404)
    return render(
        request,
        "registry/project_detail.html",
        {
            "project": project,
            "batches": project.batches.all(),
            "is_owner": is_owner,
            "issue_form": IssueForm() if request.user.is_staff else None,
        },
    )


@login_required
def project_create(request):
    form = ProjectForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        project = form.save(commit=False)
        project.developer = request.user.account
        project.save()
        messages.success(
            request, "Project submitted. A registry administrator will review it."
        )
        return redirect(project)
    return render(request, "registry/project_form.html", {"form": form})


@staff_member_required
@require_POST
def project_set_status(request, pk, status):
    project = get_object_or_404(Project, pk=pk)
    if status not in (Project.Status.VERIFIED, Project.Status.REJECTED):
        return redirect(project)
    project.status = status
    project.save(update_fields=["status"])
    messages.success(request, f"Project marked {project.get_status_display()}.")
    return redirect(project)


@staff_member_required
@require_POST
def project_issue(request, pk):
    project = get_object_or_404(Project, pk=pk)
    form = IssueForm(request.POST)
    if form.is_valid():
        try:
            batch = services.issue_credits(
                project, form.cleaned_data["vintage"], form.cleaned_data["quantity"]
            )
            messages.success(request, f"Issued batch {batch.serial_prefix}.")
        except CreditError as e:
            messages.error(request, str(e))
    else:
        messages.error(request, "Invalid issuance details.")
    return redirect(project)


# --- credit actions -----------------------------------------------------------


def _credit_action(request, form_class, title, submit_label, perform):
    account = request.user.account
    form = form_class(request.POST or None, account=account)
    if request.method == "POST" and form.is_valid():
        try:
            result = perform(account, form.cleaned_data)
        except CreditError as e:
            form.add_error(None, str(e))
        else:
            return result
    return render(
        request,
        "registry/credit_form.html",
        {"form": form, "title": title, "submit_label": submit_label},
    )


@login_required
def transfer(request):
    def perform(account, d):
        services.transfer(account, d["recipient"], d["batch"], d["quantity"], note=d["note"])
        messages.success(request, f"Transferred {d['quantity']} credits.")
        return redirect("dashboard")

    return _credit_action(request, TransferForm, "Transfer credits", "Transfer", perform)


@login_required
def retire(request):
    def perform(account, d):
        entry = services.retire(
            account, d["batch"], d["quantity"], d["beneficiary"], d["reason"]
        )
        messages.success(request, f"Retired {d['quantity']} tCO2e.")
        return redirect(entry)

    return _credit_action(request, RetireForm, "Retire credits", "Retire", perform)


def retirement_certificate(request, pk):
    entry = get_object_or_404(
        LedgerEntry.objects.select_related("batch__project", "from_account"),
        pk=pk,
        kind=LedgerEntry.Kind.RETIRE,
    )
    return render(request, "registry/certificate.html", {"entry": entry})


# --- marketplace --------------------------------------------------------------


def marketplace(request):
    listings = Listing.objects.filter(active=True).select_related(
        "batch__project", "seller"
    )
    return render(request, "registry/marketplace.html", {"listings": listings})


@login_required
def listing_create(request):
    def perform(account, d):
        services.create_listing(account, d["batch"], d["quantity"], d["price_per_tonne"])
        messages.success(request, "Listing published.")
        return redirect("marketplace")

    return _credit_action(request, ListingForm, "Sell credits", "Publish listing", perform)


@login_required
def listing_buy(request, pk):
    listing = get_object_or_404(
        Listing.objects.select_related("batch__project", "seller"), pk=pk, active=True
    )
    form = BuyForm(request.POST or None, initial={"quantity": listing.quantity})
    if request.method == "POST" and form.is_valid():
        try:
            services.buy(listing, request.user.account, form.cleaned_data["quantity"])
        except CreditError as e:
            form.add_error(None, str(e))
        else:
            messages.success(request, f"Bought {form.cleaned_data['quantity']} credits.")
            return redirect("dashboard")
    return render(request, "registry/buy.html", {"listing": listing, "form": form})


@login_required
@require_POST
def listing_cancel(request, pk):
    listing = get_object_or_404(Listing, pk=pk)
    try:
        services.cancel_listing(listing, request.user.account)
        messages.success(request, "Listing cancelled.")
    except CreditError as e:
        messages.error(request, str(e))
    return redirect("dashboard")
