from django.shortcuts import render

def index(request):
    return render(request, 'tienda/index.html')

def login(request):
    return render(request, 'tienda/login.html')

def registro(request):
    return render(request, 'tienda/registro.html')

def perfil(request):
    return render(request, 'tienda/perfil.html')

def recuperar(request):
    return render(request, 'tienda/recuperar.html')

def accion(request):
    return render(request, 'tienda/accion.html')

def terror(request):
    return render(request, 'tienda/terror.html')

def rpg(request):
    return render(request, 'tienda/rpg.html')

def deportes(request):
    return render(request, 'tienda/deportes.html')

def indie(request):
    return render(request, 'tienda/indie.html')