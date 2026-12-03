from django.db import models
from django.contrib.auth.models import User
from services.models import Service


class Booking(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('accepted', 'Accepted'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]

    customer = models.ForeignKey(
        User, on_delete=models.CASCADE,
        related_name='customer_bookings'
    )

    service = models.ForeignKey(
        Service, on_delete=models.CASCADE
    )

    booking_date = models.DateField()
    booking_time = models.TimeField()
    address = models.TextField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.service.name} - {self.customer.username}"
# Create your models here.
