from django.urls import path
from .views import ( ServiceListView, ServiceDetailView,ProviderServiceCreateView, ProviderServiceManageView,ProviderServiceListView)

urlpatterns = [
    path('', ServiceListView.as_view(), name='service-list'),
    path('<int:pk>/', ServiceDetailView.as_view(), name='service-detail'),
    path('create/', ProviderServiceCreateView.as_view(), name='service-create'),
    path('manage/<int:pk>/', ProviderServiceManageView.as_view(), name='provider-service-manage'),
    path('my-services/', ProviderServiceListView.as_view(), name='provider-my-services'),
]