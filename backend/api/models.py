from django.db import models

class Country(models.Model):
    """Model representing African countries with their geographic data."""
    name = models.CharField(max_length=100, unique=True)
    code = models.CharField(max_length=3, unique=True)  # ISO country code
    latitude = models.FloatField()
    longitude = models.FloatField()
    population = models.BigIntegerField(null=True, blank=True)
    capital = models.CharField(max_length=100, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name_plural = "Countries"

    def __str__(self):
        return self.name


class Risk(models.Model):
    """Model representing different types of risks."""
    RISK_CATEGORIES = [
        ('NATURAL', 'Natural Disasters'),
        ('HEALTH', 'Health Risks'),
        ('SECURITY', 'Security Risks'),
        ('ECONOMIC', 'Economic Risks'),
        ('POLITICAL', 'Political Risks'),
        ('ENVIRONMENTAL', 'Environmental Risks'),
    ]

    name = models.CharField(max_length=100)
    category = models.CharField(max_length=20, choices=RISK_CATEGORIES)
    description = models.TextField(blank=True)
    severity_level = models.IntegerField(default=1, choices=[(i, i) for i in range(1, 6)])
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['category', 'name']

    def __str__(self):
        return f"{self.name} ({self.get_category_display()})"


class Report(models.Model):
    """Model for storing generated reports."""
    country = models.ForeignKey(Country, on_delete=models.CASCADE)
    risks = models.ManyToManyField(Risk)
    time_objective = models.IntegerField(choices=[(i, f"{i} year{'s' if i > 1 else ''}") for i in range(1, 6)])
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Report for {self.country.name} - {self.time_objective} year(s)"