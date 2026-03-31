from rest_framework import serializers

from apps.vehicles.models import Vehicle

from .models import ContactMessage, CustomOrderRequest, VehicleInquiry


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = [
            "id",
            "name",
            "phone",
            "email",
            "subject",
            "message",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]


class VehicleInquirySerializer(serializers.ModelSerializer):
    vehicle_slug = serializers.SlugRelatedField(
        source="vehicle",
        slug_field="slug",
        queryset=Vehicle.objects.all(),
        write_only=True,
    )
    vehicle_title = serializers.CharField(source="vehicle.title", read_only=True)

    class Meta:
        model = VehicleInquiry
        fields = [
            "id",
            "vehicle_slug",
            "vehicle_title",
            "name",
            "phone",
            "email",
            "message",
            "status",
            "created_at",
        ]
        read_only_fields = ["id", "status", "created_at", "vehicle_title"]


class CustomOrderRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomOrderRequest
        fields = [
            "id",
            "brand",
            "model",
            "year",
            "budget",
            "condition",
            "name",
            "phone",
            "email",
            "message",
            "status",
            "created_at",
        ]
        read_only_fields = ["id", "status", "created_at"]
