from django.db import models

class FurnitureCategory(models.TextChoices):
    SOFA = 'sofa', 'Sofa'
    CHAIR = 'chair', 'Chair'
    TABLE = 'table', 'Table'
    BED = 'bed', 'Bed'
    WARDROBE = 'wardrobe', 'Wardrobe'
    DESK = 'desk', 'Desk'
    SHELF = 'shelf', 'Shelf'
    OTHER = 'other', 'Other'

class FurnitureItem(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(
        max_length=20,
        choices=FurnitureCategory.choices,
        default=FurnitureCategory.OTHER
    )
    image = models.ImageField(upload_to='furniture/')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.category})"

    class Meta:
        ordering = ['category', 'name']