from django.urls import path
from . import views

urlpatterns = [
    path('',views.list_documents,name='list-document'),
    path('upload/',views.upload_document,name="upload-document"),
    path('<str:pk>/delete/', views.delete_document, name='delete-document'),
    path('<str:pk>/',views.get_document,name="get-document"),

]
