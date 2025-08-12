from django.contrib import admin
from .models import Country, Risk, Report


@admin.register(Country)
class CountryAdmin(admin.ModelAdmin):
    list_display = ['name', 'code', 'capital', 'population', 'latitude', 'longitude']
    list_filter = ['created_at']
    search_fields = ['name', 'code', 'capital']
    ordering = ['name']


@admin.register(Risk)
class RiskAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'severity_level', 'created_at']
    list_filter = ['category', 'severity_level']
    search_fields = ['name', 'description']
    ordering = ['category', 'name']


@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = ['country', 'time_objective', 'created_at']
    list_filter = ['time_objective', 'created_at', 'country']
    search_fields = ['country__name', 'content']
    ordering = ['-created_at']
    filter_horizontal = ['risks']
    readonly_fields = ['created_at']