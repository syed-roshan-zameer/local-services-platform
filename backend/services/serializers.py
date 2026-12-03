
from rest_framework import serializers
from .models import Service


class ServiceSerializer(serializers.ModelSerializer):
    provider_name = serializers.CharField(
        source='provider.username',
        read_only=True
    )

    class Meta:
        model = Service
        fields = '__all__'
        read_only_fields = ['provider']

    def validate_price(self, value):
        if value < 0:
            raise serializers.ValidationError(
                "Price cannot be negative."
            )
        return value
