from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied
from .models import Review
from .serializers import ReviewSerializer


class ReviewCreateView(generics.CreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        booking = serializer.validated_data['booking']

        if booking.customer != self.request.user:
            raise PermissionDenied("You can review only your own bookings.")

        if booking.status != 'completed':
            raise PermissionDenied("Only completed bookings can be reviewed.")

        serializer.save(customer=self.request.user)


class ReviewListView(generics.ListAPIView):
    serializer_class = ReviewSerializer

    def get_queryset(self):
        return Review.objects.all().order_by('-created_at')
class ProviderReviewListView(generics.ListAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.profile.role != 'provider':
            raise PermissionDenied("Only providers can view these reviews.")

        return Review.objects.filter(
            booking__service__provider=self.request.user
        ).order_by('-created_at')
# Create your views here.
