from rest_framework import serializers
from .models import FurnitureItem

class FurnitureItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = FurnitureItem
        fields = ['id', 'name', 'category', 'image', 'created_at']