from rest_framework import serializers
from .models import Dueno, Veterinario, Animal, Perro, Gato, Ave, Exotico, Cita
from django.contrib.auth.models import User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

class DuenoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Dueno
        fields = '__all__'

class VeterinarioSerializer(serializers.ModelSerializer):
    user_details = UserSerializer(source='user', read_only=True)

    class Meta:
        model = Veterinario
        fields = '__all__'

class AnimalSerializer(serializers.ModelSerializer):
    dueno_nombre = serializers.ReadOnlyField(source='dueno.nombre')

    class Meta:
        model = Animal
        fields = '__all__'

class CitaSerializer(serializers.ModelSerializer):
    animal_nombre = serializers.ReadOnlyField(source='animal.nombre')
    veterinario_nombre = serializers.ReadOnlyField(source='veterinario.nombre')

    class Meta:
        model = Cita
        fields = '__all__'
