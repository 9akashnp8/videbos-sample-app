from django.contrib import admin
from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['name', 'identifier', 'created_by', 'created_at']
    list_filter = ['created_at']
    search_fields = ['name', 'identifier', 'description']
    filter_horizontal = ['members']
