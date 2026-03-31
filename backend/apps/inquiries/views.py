from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import ContactMessage, VehicleInquiry, CustomOrderRequest
from .serializers import (
    ContactMessageSerializer,
    VehicleInquirySerializer,
    CustomOrderRequestSerializer,
)


class ContactMessageCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]


class VehicleInquiryCreateView(generics.CreateAPIView):
    queryset = VehicleInquiry.objects.all()
    serializer_class = VehicleInquirySerializer
    permission_classes = [AllowAny]


class CustomOrderRequestCreateView(generics.CreateAPIView):
    queryset = CustomOrderRequest.objects.all()
    serializer_class = CustomOrderRequestSerializer
    permission_classes = [AllowAny]