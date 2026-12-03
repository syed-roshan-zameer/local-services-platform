from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from .models import Booking
from .serializers import (
    BookingSerializer,
    BookingCancelSerializer,
    ProviderBookingStatusSerializer
)
from notifications.models import Notification


class BookingCreateView(generics.CreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        booking = serializer.save(customer=self.request.user)

        if booking.service.provider:
            Notification.objects.create(
                user=booking.service.provider,
                message=f"New booking received for {booking.service.name}."
            )


class BookingListView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(
            customer=self.request.user
        ).order_by('-created_at')


class BookingCancelView(generics.UpdateAPIView):
    serializer_class = BookingCancelSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(
            customer=self.request.user
        )

    def perform_update(self, serializer):
        booking = serializer.save(status='cancelled')

        if booking.service.provider:
            Notification.objects.create(
                user=booking.service.provider,
                message=f"Customer cancelled the booking for {booking.service.name}."
            )


class ProviderBookingListView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.profile.role != 'provider':
            raise PermissionDenied("Only providers can view these bookings.")

        return Booking.objects.filter(
            service__provider=self.request.user
        ).order_by('-created_at')


class ProviderBookingStatusView(generics.UpdateAPIView):
    serializer_class = ProviderBookingStatusSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.profile.role != 'provider':
            raise PermissionDenied("Only providers can update bookings.")

        return Booking.objects.filter(
            service__provider=self.request.user
        )

    def perform_update(self, serializer):
        booking = serializer.save()

        Notification.objects.create(
            user=booking.customer,
            message=f"Your booking for {booking.service.name} is now {booking.status}."
        )