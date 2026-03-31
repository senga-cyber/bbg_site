from django.db import models
from apps.core.models import TimeStampedModel


class Brand(TimeStampedModel):
    name = models.CharField(max_length=100, unique=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class VehicleModel(TimeStampedModel):
    brand = models.ForeignKey(Brand, on_delete=models.CASCADE, related_name="models")
    name = models.CharField(max_length=100)

    class Meta:
        unique_together = ("brand", "name")
        ordering = ["brand__name", "name"]

    def __str__(self):
        return f"{self.brand.name} {self.name}"


class Vehicle(TimeStampedModel):
    STATUS_CHOICES = (
        ("available", "Disponible"),
        ("reserved", "Réservé"),
        ("sold", "Vendu"),
    )

    CONDITION_CHOICES = (
        ("new", "Neuf"),
        ("used", "Occasion"),
    )

    TRANSMISSION_CHOICES = (
        ("manual", "Manuelle"),
        ("automatic", "Automatique"),
    )

    FUEL_CHOICES = (
        ("gasoline", "Essence"),
        ("diesel", "Diesel"),
        ("hybrid", "Hybride"),
        ("electric", "Électrique"),
    )

    brand = models.ForeignKey(Brand, on_delete=models.PROTECT, related_name="vehicles")
    model = models.ForeignKey(VehicleModel, on_delete=models.PROTECT, related_name="vehicles")
    title = models.CharField(max_length=150)
    slug = models.SlugField(unique=True)
    year = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=12, decimal_places=2)
    mileage = models.PositiveIntegerField(default=0)
    fuel_type = models.CharField(max_length=20, choices=FUEL_CHOICES)
    transmission = models.CharField(max_length=20, choices=TRANSMISSION_CHOICES)
    condition = models.CharField(max_length=10, choices=CONDITION_CHOICES)
    color = models.CharField(max_length=50, blank=True)
    description = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="available")
    is_featured = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title


class VehicleImage(TimeStampedModel):
    vehicle = models.ForeignKey(Vehicle, on_delete=models.CASCADE, related_name="images")
    image = models.ImageField(upload_to="vehicles/")
    alt_text = models.CharField(max_length=150, blank=True)
    is_main = models.BooleanField(default=False)

    def __str__(self):
        return f"Image - {self.vehicle.title}"