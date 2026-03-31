from rest_framework import serializers

from .models import Brand, Vehicle, VehicleImage, VehicleModel


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = ["id", "name"]


class VehicleModelSerializer(serializers.ModelSerializer):
    brand = BrandSerializer(read_only=True)

    class Meta:
        model = VehicleModel
        fields = ["id", "name", "brand"]


class VehicleImageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = VehicleImage
        fields = ["id", "image", "alt_text", "is_main"]

    def get_image(self, obj):
        request = self.context.get("request")
        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)
        if obj.image:
            return obj.image.url
        return None


class VehicleListSerializer(serializers.ModelSerializer):
    brand = BrandSerializer(read_only=True)
    model = VehicleModelSerializer(read_only=True)
    main_image = serializers.SerializerMethodField()

    class Meta:
        model = Vehicle
        fields = [
            "id",
            "title",
            "slug",
            "brand",
            "model",
            "year",
            "price",
            "mileage",
            "fuel_type",
            "transmission",
            "condition",
            "color",
            "status",
            "is_featured",
            "main_image",
        ]

    def get_main_image(self, obj):
        request = self.context.get("request")
        main = obj.images.filter(is_main=True).first() or obj.images.first()
        if main and main.image and request:
            return request.build_absolute_uri(main.image.url)
        if main and main.image:
            return main.image.url
        return None


class VehicleDetailSerializer(serializers.ModelSerializer):
    brand = BrandSerializer(read_only=True)
    model = VehicleModelSerializer(read_only=True)
    images = VehicleImageSerializer(many=True, read_only=True)

    class Meta:
        model = Vehicle
        fields = [
            "id",
            "title",
            "slug",
            "brand",
            "model",
            "year",
            "price",
            "mileage",
            "fuel_type",
            "transmission",
            "condition",
            "color",
            "description",
            "status",
            "is_featured",
            "images",
            "created_at",
        ]
