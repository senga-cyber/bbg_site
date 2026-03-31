from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .models import Vehicle, Brand
from .serializers import (
    VehicleListSerializer,
    VehicleDetailSerializer,
    BrandSerializer,
)


class BrandViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Brand.objects.all().order_by("name")
    serializer_class = BrandSerializer
    permission_classes = [AllowAny]


class VehicleViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        queryset = (
            Vehicle.objects.select_related("brand", "model", "model__brand")
            .prefetch_related("images")
            .all()
            .order_by("-created_at")
        )

        params = self.request.query_params

        brand = params.get("brand")
        status_value = params.get("status")
        condition = params.get("condition")
        fuel_type = params.get("fuel_type")
        transmission = params.get("transmission")
        is_featured = params.get("is_featured")
        search = params.get("search")
        min_price = params.get("min_price")
        max_price = params.get("max_price")
        year = params.get("year")

        if brand:
            queryset = queryset.filter(brand__name__icontains=brand)

        if status_value:
            queryset = queryset.filter(status=status_value)

        if condition:
            queryset = queryset.filter(condition=condition)

        if fuel_type:
            queryset = queryset.filter(fuel_type=fuel_type)

        if transmission:
            queryset = queryset.filter(transmission=transmission)

        if is_featured in ["true", "1", "yes"]:
            queryset = queryset.filter(is_featured=True)

        if search:
            queryset = queryset.filter(title__icontains=search)

        if year:
            queryset = queryset.filter(year=year)

        if min_price:
            try:
                queryset = queryset.filter(price__gte=min_price)
            except ValueError:
                pass

        if max_price:
            try:
                queryset = queryset.filter(price__lte=max_price)
            except ValueError:
                pass

        return queryset

    def get_serializer_class(self):
        if self.action == "retrieve":
            return VehicleDetailSerializer
        return VehicleListSerializer