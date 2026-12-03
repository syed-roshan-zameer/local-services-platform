from django.db import models
from django.contrib.auth.models import User
from bookings.models import Booking


class Review(models.Model):
    customer = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    booking = models.OneToOneField(
        Booking,
        on_delete=models.CASCADE
    )

    rating = models.PositiveSmallIntegerField()
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.customer.username} - {self.rating}/5"
# Create your models here.
