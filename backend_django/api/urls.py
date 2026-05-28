from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DuenoViewSet, VeterinarioViewSet, AnimalViewSet, CitaViewSet

router = DefaultRouter()
router.register(r'duenos', DuenoViewSet)
router.register(r'veterinarios', VeterinarioViewSet)
router.register(r'animales', AnimalViewSet)
router.register(r'citas', CitaViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
