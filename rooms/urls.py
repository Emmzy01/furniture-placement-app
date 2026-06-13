from django.urls import path
from .views import RoomPhotoListCreateView, RoomPhotoDeleteView

urlpatterns = [
    path('', RoomPhotoListCreateView.as_view(), name='room-list-create'),
    path('<int:pk>/', RoomPhotoDeleteView.as_view(), name='room-delete'),
]