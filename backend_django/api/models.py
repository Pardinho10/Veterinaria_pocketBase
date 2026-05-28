from django.db import models
from django.contrib.auth.models import User

class Persona(models.Model):
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    telefono = models.CharField(max_length=20)
    email = models.EmailField(unique=True)

    class Meta:
        abstract = True

class Dueno(Persona):
    direccion = models.TextField()
    fecha_registro = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.nombre} {self.apellido}"

class Veterinario(Persona):
    especialidad = models.CharField(max_length=100)
    numero_licencia = models.CharField(max_length=50, unique=True)
    user = models.OneToOneField(User, on_delete=models.CASCADE)

    def __str__(self):
        return f"Dr. {self.apellido} - {self.especialidad}"

class Animal(models.Model):
    NOMBRE_ESPECIES = [
        ('PERRO', 'Perro'),
        ('GATO', 'Gato'),
        ('AVE', 'Ave'),
        ('EXOTICO', 'Exótico'),
    ]
    nombre = models.CharField(max_length=100)
    especie = models.CharField(max_length=10, choices=NOMBRE_ESPECIES)
    raza = models.CharField(max_length=100, blank=True, null=True)
    edad = models.IntegerField()
    peso = models.DecimalField(max_digits=5, decimal_places=2)
    dueno = models.ForeignKey(Dueno, on_delete=models.CASCADE, related_name='animales')
    fecha_nacimiento = models.DateField(null=True, blank=True)

    def __str__(self):
        return f"{self.especie}: {self.nombre}"


class Perro(Animal):
    tipo_pelo = models.CharField(max_length=50, blank=True, null=True)
    
    def __str__(self):
        return f"Perro: {self.nombre} (Dueño: {self.dueno})"

class Gato(Animal):
    es_interior = models.BooleanField(default=True)

    def __str__(self):
        return f"Gato: {self.nombre} (Dueño: {self.dueno})"

class Ave(Animal):
    capacidad_vuelo = models.BooleanField(default=True)

    def __str__(self):
        return f"Ave: {self.nombre} (Dueño: {self.dueno})"

class Exotico(Animal):
    habitat_requerido = models.CharField(max_length=200)

    def __str__(self):
        return f"Exótico: {self.nombre} (Dueño: {self.dueno})"

class Cita(models.Model):
    animal = models.ForeignKey(Animal, on_delete=models.CASCADE, related_name='citas') # Note: In actual Django, we'd use a GenericForeignKey or a base Animal model. 
    # To keep it simple for the 24h goal, I'll use a concrete Animal model if needed, 
    # but since I used abstract, I need a concrete base or a way to relate.
    # Correction: I will make Animal concrete and others inherit from it.
    veterinario = models.ForeignKey(Veterinario, on_delete=models.CASCADE)
    fecha = models.DateTimeField()
    motivo = models.TextField()
    notas = models.TextField(blank=True, null=True)
    completada = models.BooleanField(default=False)

    def __str__(self):
        return f"Cita {self.fecha} - {self.animal}"
