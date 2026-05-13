from django.db import models
from django.conf import settings


class Project(models.Model):
    COLOR_CHOICES = [
        ('#6366F1', 'Indigo'),
        ('#8B5CF6', 'Violet'),
        ('#EC4899', 'Pink'),
        ('#EF4444', 'Red'),
        ('#F59E0B', 'Amber'),
        ('#10B981', 'Emerald'),
        ('#06B6D4', 'Cyan'),
        ('#3B82F6', 'Blue'),
    ]

    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    color = models.CharField(max_length=7, choices=COLOR_CHOICES, default='#6366F1')
    identifier = models.CharField(max_length=6, help_text='Short uppercase project code, e.g. PULSE')
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='created_projects',
    )
    members = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        related_name='projects',
        blank=True,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.name
