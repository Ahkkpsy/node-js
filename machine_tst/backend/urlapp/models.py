from django.db import models
from django.contrib.auth.models import User

class URL(models.Model):
    
    username = models.ForeignKey(User,on_delete=models.CASCADE)
    title = models.CharField(max_length=100)
    original_url = models.URLField(max_length=2000)
    short_url = models.CharField(max_length=100,unique=True)
    added_time = models.DateField(auto_now_add=True)
    
    def __str__(self):
        return self.title
    