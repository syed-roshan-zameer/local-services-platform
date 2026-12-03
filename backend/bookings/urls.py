from django.urls import path
from .views import BookingCreateView, BookingListView,BookingCancelView,ProviderBookingListView,ProviderBookingStatusView

urlpatterns = [
    path('', BookingListView.as_view(), name='booking-list'),
    path('create/', BookingCreateView.as_view(), name='booking-create'),
    path('<int:pk>/cancel/', BookingCancelView.as_view(), name='booking-cancel'),
    path('provider/', ProviderBookingListView.as_view(), name='provider-booking-list'),
    path('<int:pk>/provider-status/', ProviderBookingStatusView.as_view(), name='provider-booking-status'),
]