from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .models import Auto
from .serializers import AutoSerializer

class AutoViewSet(viewsets.ModelViewSet):
    queryset = Auto.objects.all()
    serializer_class = AutoSerializer
    permission_classes = [AllowAny]