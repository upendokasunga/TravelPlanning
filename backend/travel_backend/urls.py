from django.urls import include, path

urlpatterns = [
    path("api/", include("api.urls")),  # mount our API app
]
