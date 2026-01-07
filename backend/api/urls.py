from django.urls import path
from . import views

urlpatterns = [
    path("destinations/", views.DestinationListView.as_view(), name="destinations"),
    path("recommendations/", views.RecommendationView.as_view(), name="recommendations"),
]
