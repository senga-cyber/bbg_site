from django.contrib import admin
from .models import Brand, VehicleModel, Vehicle, VehicleImage


class VehicleImageInline(admin.TabularInline):
    model = VehicleImage
    extra = 1


@admin.register(Vehicle)
class VehicleAdmin(admin.ModelAdmin):
    list_display = ("title", "brand", "model", "year", "price", "status", "is_featured")
    list_filter = ("status", "condition", "fuel_type", "transmission", "brand")
    search_fields = ("title", "brand__name", "model__name")
    prepopulated_fields = {"slug": ("title",)}
    inlines = [VehicleImageInline]


admin.site.register(Brand)
admin.site.register(VehicleModel)