from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied
from .models import Service
from .serializers import ServiceSerializer


class ServiceListView(generics.ListAPIView):
    serializer_class = ServiceSerializer

    def get_queryset(self):
        queryset = Service.objects.filter(
        is_active=True,
        provider__isnull=False
        )
        category = self.request.query_params.get('category')
        search = self.request.query_params.get('search')
        ordering = self.request.query_params.get('ordering')

        if ordering in ['price', '-price']:
            queryset = queryset.order_by(ordering)

        if search:
            queryset = queryset.filter(name__icontains=search)

        if category:
            queryset = queryset.filter(category=category)

        return queryset


class ServiceDetailView(generics.RetrieveAPIView):
    queryset = Service.objects.filter(
    is_active=True,
    provider__isnull=False
    )
    serializer_class = ServiceSerializer


class ProviderServiceCreateView(generics.CreateAPIView):
    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        if self.request.user.profile.role != 'provider':
            raise PermissionDenied("Only providers can add services.")

        serializer.save(provider=self.request.user)
class ProviderServiceListView(generics.ListAPIView):
    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.profile.role != 'provider':
            raise PermissionDenied(
                "Only providers can view their services."
            )

        return Service.objects.filter(
            provider=self.request.user,
            is_active=True
        )

class ProviderServiceManageView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.profile.role != 'provider':
            return Service.objects.none()

        return Service.objects.filter(provider=self.request.user)

    def perform_destroy(self, instance):
        active_bookings = instance.booking_set.filter(
            status__in=['pending', 'accepted']
        )

        if active_bookings.exists():
           raise PermissionDenied(
               "Cannot deactivate this service because it has pending or accepted bookings."
            )

        instance.is_active = False
        instance.save()