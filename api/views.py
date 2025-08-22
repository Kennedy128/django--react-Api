from django.shortcuts import render

from django.http import JsonResponse

def user_list(request):
    users = [
        {"id": 1, "name": "Alice"},
        {"id": 2, "name": "Bob"},
        {"id": 3, "name": "Charlie"},
    ]
    return JsonResponse(users, safe=False)

