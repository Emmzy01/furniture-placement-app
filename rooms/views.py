from rest_framework import generics
from rest_framework.parsers import MultiPartParser, FormParser
from .models import RoomPhoto
from .serializers import RoomPhotoSerializer

class RoomPhotoListCreateView(generics.ListCreateAPIView):
    queryset = RoomPhoto.objects.all()
    serializer_class = RoomPhotoSerializer
    parser_classes = [MultiPartParser, FormParser]

class RoomPhotoDeleteView(generics.DestroyAPIView):
    queryset = RoomPhoto.objects.all()
    serializer_class = RoomPhotoSerializer