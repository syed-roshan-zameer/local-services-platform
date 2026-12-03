from django.urls import path
from .views import ReviewCreateView, ReviewListView,ProviderReviewListView

urlpatterns = [
    path('', ReviewListView.as_view(), name='review-list'),
    path('create/', ReviewCreateView.as_view(), name='review-create'),
    path('provider/', ProviderReviewListView.as_view(), name='provider-review-list'),
]