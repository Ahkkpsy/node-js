from django.urls import path
from . import views


urlpatterns = [
    path('api/signup/', views.signup, name='signup'),
    path('api/login/', views.login, name='login'),
    path('api/logout/', views.logout, name='logout'),

    path('api/urls/', views.home, name='home'),
    path('api/urls/add/', views.add_url, name='add_url'),
    path('api/urls/edit/<int:id>/', views.edit_url, name='edit_url'),
    path('api/urls/delete/<int:id>/', views.delete_url, name='delete_url'),

    path('<str:short_url>/', views.redirect_url, name='redirect_url'),
]