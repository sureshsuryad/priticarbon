from django.apps import AppConfig


class RegistryConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "registry"
    verbose_name = "Carbon registry"

    def ready(self):
        from . import signals  # noqa: F401
