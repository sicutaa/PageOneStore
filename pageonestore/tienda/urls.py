from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('login/', views.login, name='login'),
    path('registro/', views.registro, name='registro'),
    path('perfil/', views.perfil, name='perfil'),
    path('recuperar/', views.recuperar, name='recuperar'),

    path('accion/', views.accion, name='accion'),
    path('terror/', views.terror, name='terror'),
    path('rpg/', views.rpg, name='rpg'),
    path('deportes/', views.deportes, name='deportes'),
    path('indie/', views.indie, name='indie'),
]