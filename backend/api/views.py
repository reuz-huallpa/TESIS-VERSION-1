from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import HttpResponse
from django.shortcuts import render

from django.http import JsonResponse


def home(request):
    return HttpResponse("<h1>Bienvenido a la plataforma de multidestinos</h1>")

@api_view(["GET"])
def ping(request):
    return Response({"message": "OK"})

def home(request):
    return render(request, 'index.html')

