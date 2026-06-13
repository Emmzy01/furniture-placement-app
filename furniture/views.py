from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from rest_framework.parsers import MultiPartParser, FormParser
from .models import FurnitureItem
from .serializers import FurnitureItemSerializer

class FurnitureListCreateView(generics.ListCreateAPIView):
    queryset = FurnitureItem.objects.all()
    serializer_class = FurnitureItemSerializer
    parser_classes = [MultiPartParser, FormParser]

    def get_queryset(self):
        queryset = FurnitureItem.objects.all()
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category=category)
        return queryset

class FurnitureDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = FurnitureItem.objects.all()
    serializer_class = FurnitureItemSerializer