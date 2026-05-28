from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import Dueno, Veterinario, Animal, Cita
from .serializers import DuenoSerializer, VeterinarioSerializer, AnimalSerializer, CitaSerializer
from django.contrib.auth.models import User

class DuenoViewSet(viewsets.ModelViewSet):
    queryset = Dueno.objects.all()
    serializer_class = DuenoSerializer

class VeterinarioViewSet(viewsets.ModelViewSet):
    queryset = Veterinario.objects.all()
    serializer_class = VeterinarioSerializer

    def perform_create(self, serializer):
        # Create a User for the Veterinarian
        username = serializer.validated_data.get('email')
        user, created = User.objects.get_or_create(username=username, defaults={'email': username})
        serializer.save(user=user)

class AnimalViewSet(viewsets.ModelViewSet):
    queryset = Animal.objects.all()
    serializer_class = AnimalSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        especie = self.request.query_params.get('especie')
        if especie:
            queryset = queryset.filter(especie=especie.upper())
        return queryset

class CitaViewSet(viewsets.ModelViewSet):
    queryset = Cita.objects.all()
    serializer_class = CitaSerializer
