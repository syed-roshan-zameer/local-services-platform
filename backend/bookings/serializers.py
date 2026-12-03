
from rest_framework import serializers
from .models import Booking
from django.utils import timezone
from datetime import datetime


class BookingSerializer(serializers.ModelSerializer):
    service_name = serializers.CharField(
        source='service.name',
        read_only=True
    )
    provider_name = serializers.CharField(
        source='service.provider.username',
        read_only=True
    )

    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ['customer', 'status', 'created_at']

    def validate_service(self, value):
        if not value.is_active:
           raise serializers.ValidationError(
              "This service is currently unavailable."
        )

        if not value.provider:
           raise serializers.ValidationError(
              "This service has no assigned provider and cannot be booked."
        )

        request = self.context.get('request')

        if request and value.provider == request.user:
           raise serializers.ValidationError(
             "You cannot book your own service."
        )

        return value

    def validate_booking_date(self, value):
        if value < timezone.localdate():
            raise serializers.ValidationError(
                "Booking date cannot be in the past."
            )
        return value

    def validate(self, attrs):
        booking_date = attrs.get('booking_date')
        booking_time = attrs.get('booking_time')

        if booking_date and booking_time:
            booking_datetime = timezone.make_aware(
                datetime.combine(booking_date, booking_time),
                timezone.get_current_timezone()
            )

            if booking_datetime < timezone.now():
                raise serializers.ValidationError(
                    "Booking date and time cannot be in the past."
                )

        return attrs

class BookingCancelSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = ['status']
        read_only_fields = ['status']


class ProviderBookingStatusSerializer(serializers.ModelSerializer):
    status = serializers.ChoiceField(
        choices=[
            ('accepted', 'Accepted'),
            ('completed', 'Completed')
        ]
    )

    class Meta:
        model = Booking
        fields = ['status']

    def validate_status(self, value):
        current_status = self.instance.status

        if value == 'accepted' and current_status != 'pending':
            raise serializers.ValidationError(
                "Only pending bookings can be accepted."
            )

        if value == 'completed' and current_status != 'accepted':
            raise serializers.ValidationError(
                "Only accepted bookings can be completed."
            )

        return value
