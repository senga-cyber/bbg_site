from rest_framework.routers import DefaultRouter
from .views import VehicleViewSet, BrandViewSet

router = DefaultRouter()
router.register(r"vehicles", VehicleViewSet, basename="vehicle")
router.register(r"brands", BrandViewSet, basename="brand")

urlpatterns = router.urls