from rest_framework import serializers
from .models import Review


class ReviewSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(
        source='customer.username',
        read_only=True
    )

    service_name = serializers.CharField(
        source='booking.service.name',
        read_only=True
    )

    class Meta:
        model = Review
        fields = '__all__'
        read_only_fields = ['customer', 'created_at']

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError(
                "Rating must be between 1 and 5."
            )
        return value
    def validate_booking(self, value):
        if Review.objects.filter(booking=value).exists():
            raise serializers.ValidationError(
               "You have already reviewed this booking."
            )
        return value