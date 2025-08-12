from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

# Create a router and register our viewsets
router = DefaultRouter()
router.register(r'countries', views.CountryViewSet)
router.register(r'risks', views.RiskViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('report/', views.generate_report, name='generate_report'),
    path('reports/', views.get_reports, name='get_reports'),
    path('voice/', views.process_voice_input, name='process_voice_input'),
]