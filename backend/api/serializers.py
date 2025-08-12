from rest_framework import serializers
from .models import Country, Risk, Report


class CountrySerializer(serializers.ModelSerializer):
    """Serializer for Country model."""
    
    class Meta:
        model = Country
        fields = [
            'id', 'name', 'code', 'latitude', 'longitude', 
            'population', 'capital', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class RiskSerializer(serializers.ModelSerializer):
    """Serializer for Risk model."""
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    
    class Meta:
        model = Risk
        fields = [
            'id', 'name', 'category', 'category_display', 
            'description', 'severity_level', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class ReportCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating reports."""
    risks = serializers.ListField(
        child=serializers.IntegerField(),
        write_only=True
    )
    
    class Meta:
        model = Report
        fields = ['country', 'risks', 'time_objective']
        
    def create(self, validated_data):
        risks_data = validated_data.pop('risks')
        report = Report.objects.create(**validated_data)
        report.risks.set(risks_data)
        
        # Generate basic report content
        country_name = report.country.name
        risk_count = len(risks_data)
        time_obj = report.time_objective
        
        report.content = f"""
        === RAPPORT D'ANALYSE POUR {country_name.upper()} ===
        
        Période d'analyse: {time_obj} an{'s' if time_obj > 1 else ''}
        Nombre de risques évalués: {risk_count}
        
        Résumé exécutif:
        Ce rapport synthétique analyse les risques sélectionnés pour {country_name} 
        sur une période de {time_obj} an{'s' if time_obj > 1 else ''}.
        
        Les {risk_count} facteurs de risque identifiés nécessitent une attention 
        particulière pour assurer une analyse complète de la situation.
        
        Statut: Rapport généré avec succès
        Date: {report.created_at.strftime('%d/%m/%Y à %H:%M')}
        
        Note: Ce rapport est une version simplifiée. 
        Des analyses plus détaillées seront disponibles prochainement.
        """
        
        report.save()
        return report


class ReportSerializer(serializers.ModelSerializer):
    """Serializer for Report model."""
    country = CountrySerializer(read_only=True)
    risks = RiskSerializer(many=True, read_only=True)
    time_objective_display = serializers.CharField(source='get_time_objective_display', read_only=True)
    
    class Meta:
        model = Report
        fields = [
            'id', 'country', 'risks', 'time_objective', 
            'time_objective_display', 'content', 'created_at'
        ]
        read_only_fields = ['created_at']