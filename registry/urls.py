from django.urls import path

from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("signup/", views.signup, name="signup"),
    path("dashboard/", views.dashboard, name="dashboard"),
    path("projects/", views.project_list, name="project_list"),
    path("projects/new/", views.project_create, name="project_create"),
    path("projects/<int:pk>/", views.project_detail, name="project_detail"),
    path("projects/<int:pk>/issue/", views.project_issue, name="project_issue"),
    path(
        "projects/<int:pk>/status/<str:status>/",
        views.project_set_status,
        name="project_set_status",
    ),
    path("credits/transfer/", views.transfer, name="transfer"),
    path("credits/retire/", views.retire, name="retire"),
    path(
        "retirements/<int:pk>/",
        views.retirement_certificate,
        name="retirement_certificate",
    ),
    path("marketplace/", views.marketplace, name="marketplace"),
    path("marketplace/sell/", views.listing_create, name="listing_create"),
    path("marketplace/<int:pk>/buy/", views.listing_buy, name="listing_buy"),
    path("marketplace/<int:pk>/cancel/", views.listing_cancel, name="listing_cancel"),
]
