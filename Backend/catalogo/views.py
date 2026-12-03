from django.contrib.auth import authenticate
from rest_framework import viewsets, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from .models import Auto
from .serializers import AutoSerializer


class AutoViewSet(viewsets.ModelViewSet):
    queryset = Auto.objects.all()
    serializer_class = AutoSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


@api_view(['POST'])
@permission_classes([AllowAny])
def iniciar_sesion(request):
    usuario = request.data.get('usuario')
    contrasena = request.data.get('contrasena')

    user = authenticate(username=usuario, password=contrasena)
    if user is not None:
        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'usuario': user.username,
            'mensaje': 'Inicio de sesión exitoso'
        })

    return Response(
        {'error': 'Usuario o contraseña incorrectos'},
        status=status.HTTP_400_BAD_REQUEST
    )
@api_view(['GET'])
@permission_classes([AllowAny])
def estado_servidor(request):
    Auto.objects.exists()
    return Response({
        'estado': 'activo',
        'mensaje': 'Backend y base de datos funcionando correctamente'
    })