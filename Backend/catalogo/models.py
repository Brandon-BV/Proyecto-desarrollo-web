from django.db import models

class Auto(models.Model):
    COMBUSTIBLES = [
        ('BENCINA', 'Bencina'),
        ('DIESEL', 'Diésel'),
        ('HIBRIDO', 'Híbrido'),
        ('ELECTRICO', 'Eléctrico'),
    ]

    marca = models.CharField(max_length=60)
    modelo = models.CharField(max_length=80)
    anio = models.PositiveIntegerField()
    precio = models.PositiveIntegerField()
    kilometraje = models.PositiveIntegerField(default=0)
    combustible = models.CharField(max_length=20, choices=COMBUSTIBLES, default='BENCINA')
    descripcion = models.TextField(blank=True, default='')
    imagen = models.CharField(max_length=500, blank=True)
    disponible = models.BooleanField(default=True)
    creado = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-creado']

    def __str__(self):
        return f"{self.marca} {self.modelo} ({self.anio})"
