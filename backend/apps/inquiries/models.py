from django.db import models
from apps.core.models import TimeStampedModel
from apps.vehicles.models import Vehicle


class ContactMessage(TimeStampedModel):
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    subject = models.CharField(max_length=150, blank=True)
    message = models.TextField()

    def __str__(self):
        return self.name


class VehicleInquiry(TimeStampedModel):
    STATUS_CHOICES = (
        ("new", "Nouveau"),
        ("contacted", "Contacté"),
        ("in_progress", "En cours"),
        ("closed", "Clôturé"),
    )

    vehicle = models.ForeignKey(Vehicle, on_delete=models.CASCADE, related_name="inquiries")
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="new")

    def __str__(self):
        return f"{self.name} - {self.vehicle.title}"


class CustomOrderRequest(TimeStampedModel):
    STATUS_CHOICES = (
        ("new", "Nouveau"),
        ("contacted", "Contacté"),
        ("in_progress", "En cours"),
        ("closed", "Clôturé"),
    )

    brand = models.CharField(max_length=100)
    model = models.CharField(max_length=100, blank=True)
    year = models.PositiveIntegerField(null=True, blank=True)
    budget = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    condition = models.CharField(max_length=20, blank=True)
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="new")

    def __str__(self):
        return f"{self.name} - {self.brand} {self.model}"