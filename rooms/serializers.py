from rest_framework import serializers
from .models import RoomPhoto

class RoomPhotoSerializer(serializers.ModelSerializer):
    class Meta:
        model = RoomPhoto
        fields = ['id', 'image', 'uploaded_at']