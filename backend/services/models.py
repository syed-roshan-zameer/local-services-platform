from django.db import models
from django.contrib.auth.models import User


class Service(models.Model):
    CATEGORY_CHOICES = [
        ('home', 'Home Services'),
        ('repair', 'Repair Services'),
        ('cleaning', 'Cleaning Services'),
        ('other', 'Other'),
    ]

    provider = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='services',
        null=True,
        blank=True
    )

    name = models.CharField(max_length=100)
    description = models.TextField()
    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES,
        default='other'
    )
    price = models.DecimalField(max_digits=10, decimal_places=2)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name