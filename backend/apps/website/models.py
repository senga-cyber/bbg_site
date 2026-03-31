from django.db import models
from apps.core.models import TimeStampedModel


class SiteSetting(TimeStampedModel):
    site_name = models.CharField(max_length=120, default="BBG Service")
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    whatsapp = models.CharField(max_length=20, blank=True)
    address = models.CharField(max_length=255, blank=True)
    about_text = models.TextField(blank=True)

    def __str__(self):
        return self.site_name