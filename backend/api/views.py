from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import DestinationSerializer
from .recommender import load_destinations, recommend
from rest_framework import status

class DestinationListView(APIView):
    """Return all available destinations (simple GET)."""
    def get(self, request):
        data = load_destinations()
        serializer = DestinationSerializer(data, many=True)
        # using serializer only for validation/display; it's not saving to DB
        return Response(serializer.data)

class RecommendationView(APIView):
    """
    POST endpoint that accepts user preferences and returns ranked recommendations.

    Expected JSON body:
    {
      "budget": 2000,
      "travel_type": "adventure",
      "season": "summer",
      "tags": ["beach", "hiking"]
    }
    """
    def post(self, request):
        prefs = request.data or {}
        # basic validation
        try:
            top_n = int(request.query_params.get("top_n", 5))
        except:
            top_n = 5

        recs = recommend(prefs, top_n=top_n)
        return Response({"preferences": prefs, "recommendations": recs}, status=status.HTTP_200_OK)
