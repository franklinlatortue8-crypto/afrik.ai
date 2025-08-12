from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Country, Risk, Report
from .serializers import (
    CountrySerializer, RiskSerializer, 
    ReportSerializer, ReportCreateSerializer
)


class CountryViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for managing African countries."""
    queryset = Country.objects.all()
    serializer_class = CountrySerializer


class RiskViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for managing risk types."""
    queryset = Risk.objects.all()
    serializer_class = RiskSerializer


@api_view(['POST'])
def generate_report(request):
    """
    Generate a risk analysis report for a specific country.
    
    Expected payload:
    {
        "country": 1,
        "risks": [1, 2, 3, 4],
        "time_objective": 3
    }
    """
    serializer = ReportCreateSerializer(data=request.data)
    
    if serializer.is_valid():
        report = serializer.save()
        response_serializer = ReportSerializer(report)
        
        return Response({
            'success': True,
            'message': 'Rapport généré avec succès',
            'data': response_serializer.data
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        'success': False,
        'message': 'Erreur lors de la génération du rapport',
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def get_reports(request):
    """Get all generated reports."""
    reports = Report.objects.all()[:10]  # Limit to 10 most recent
    serializer = ReportSerializer(reports, many=True)
    
    return Response({
        'success': True,
        'data': serializer.data
    })


# Future endpoint for voice recognition
@api_view(['POST'])
def process_voice_input(request):
    """
    Future endpoint for processing voice recognition input.
    Currently returns a placeholder response.
    """
    return Response({
        'success': False,
        'message': 'Reconnaissance vocale non implémentée',
        'data': {
            'status': 'coming_soon',
            'features': ['speech_to_text', 'natural_language_processing']
        }
    }, status=status.HTTP_501_NOT_IMPLEMENTED)