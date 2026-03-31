from django.urls import path
from .views import (
    ContactMessageCreateView,
    VehicleInquiryCreateView,
    CustomOrderRequestCreateView,
)

urlpatterns = [
    path("contact/", ContactMessageCreateView.as_view(), name="contact-message-create"),
    path("vehicle/", VehicleInquiryCreateView.as_view(), name="vehicle-inquiry-create"),
    path("custom-order/", CustomOrderRequestCreateView.as_view(), name="custom-order-create"),
]