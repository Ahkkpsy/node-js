from django.shortcuts import redirect , get_object_or_404
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.core.paginator import Paginator
from rest_framework import status,permissions
from rest_framework.decorators import api_view,permission_classes
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny
from django.contrib.auth.forms import UserCreationForm
from django.db.models import Q   

from .models import URL

#SIGNUP

@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def signup(request):
    
    form = UserCreationForm(data=request.data)
    if form.is_valid():
        user = form.save()
        
        return Response(
            { "message": "account created successfullyyyy"},
            status=status.HTTP_201_CREATED
        )
        
    return Response(
        form.errors,
        status=status.HTTP_400_BAD_REQUEST
    )
       
       
#LOGIN

@api_view(['POST'])
@permission_classes([AllowAny]) 

def login(request):
    
    username = request.data.get('username')    
    password= request.data.get('password')

    if not username or not password:
        return Response(
            {'error : pls provide username and password!!!!'},
            status=status.HTTP_400_BAD_REQUEST
        )
        
        
    user = authenticate(username=username, password=password)

    if user is None:
        return Response(
            {'error': 'Invalid username or password'},
            status=status.HTTP_401_UNAUTHORIZED
        )
        
    token, created = Token.objects.get_or_create(user=user)
    
    return Response(
    {
        'message': 'Login successful',
        'token': token.key,
        'username': user.username
    },
    status=status.HTTP_200_OK
)
    
    
    
#LOGOUT

@api_view(['POST'])
def logout(request):
    request.user.auth_token.delete()
    return Response({'message': 'Logged out successfully'})
    
    
    
    
#ADDING URL
    
@api_view(['POST'])

def add_url(request):
    user = request.user
    count = URL.objects.filter(username=user).count()
    
    if count>=5:
        return Response(
            {'error' :'u can add only 5 url'},
            status=400
        )
    
    title = request.data.get('title')
    original_url = request.data.get('original_url')
    
    if not title or not original_url:
        return Response(
            {'error': 'title and url are required!!'},
            status=400
        )    
        
    url = URL.objects.create(
         username=user,
         title=title,
         original_url=original_url,
        short_url=generate_short_url()
         
     )   
    
    return Response({
        'message': 'url created successfully',
        'short_url': url.short_url,
        'original_url': url.original_url},
        status=201
        )
    
#SHORTERING URLSSS   
    
import random
import string

def generate_short_url():
    character = string.ascii_letters + string.digits
    code = ''.join(random.choices(character,k=6))
    
    while URL.objects.filter(short_url=code).exists():
        code = ''.join(random.choices(character,k=6))
        
    return code 
    
    
# READ uerl
 
    
@api_view(['GET'])
    
def home(request):
    
    url_list = URL.objects.filter(username=request.user).order_by('added_time')
    
    search = request.GET.get('search')
    
    if search:
        url_list = url_list.filter(
            Q(title__icontains=search) |
            Q(original_url__icontains=search) |
            Q(short_url__icontains=search)
        )
        
    paginator = Paginator(url_list,1)
    
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    data = []

    for url in page_obj:
        data.append({
            'id': url.id,
            'title': url.title,
            'original_url': url.original_url,
            'short_url': url.short_url,
            'short_link': request.build_absolute_uri('/' + url.short_url + '/'),
            'added_time': url.added_time
        })

    return Response({
        'urls': data,
        'current_page': page_obj.number,
        'total_pages': paginator.num_pages,
        'total_urls': paginator.count,
        'has_next': page_obj.has_next(),
        'has_previous': page_obj.has_previous()
    })   
    

#UPDATE URLS

@api_view(['PUT', 'PATCH'])
def edit_url(request, id):
    url = get_object_or_404(URL, id=id, username=request.user)

    url.title = request.data.get('title', url.title)
    url.original_url = request.data.get('original_url', url.original_url)

    url.save()

    return Response({'message': 'url updated successfully'})

#DELETE URL

@api_view(['DELETE'])
def delete_url(request, id):
    url = get_object_or_404(URL, id=id, username=request.user)

    url.delete()

    return Response({'message': 'URL deleted successfully'})




#REDIRECT 

from django.shortcuts import redirect, get_object_or_404

def redirect_url(request, short_url):
    url = get_object_or_404(URL, short_url=short_url)
    return redirect(url.original_url)