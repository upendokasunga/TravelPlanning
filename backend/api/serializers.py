from rest_framework import serializers

# Serializer for destination objects (we're loading from JSON, not DB for simplicity)
class DestinationSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()
    country = serializers.CharField()
    tags = serializers.ListField(child=serializers.CharField())
    average_cost = serializers.IntegerField()
    best_season = serializers.CharField()
    description = serializers.CharField()
    image_url = serializers.CharField(allow_blank=True, required=False)
