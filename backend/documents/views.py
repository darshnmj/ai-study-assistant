from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Document
from .serializers import DocumentSerializer

# Create your views here.
@api_view(['POST'])
def upload_document(request):
    serializer=DocumentSerializer(data=request.data)
    
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data,status=200)
    
    return Response(serializer.errors,status=400)

@api_view(['GET'])
def list_documents(request):
    documents=Document.objects.all()
    serializer=DocumentSerializer(documents,many=True)

    return Response(serializer.data)

@api_view(['GET'])
def get_document(request,pk):
    document=Document.objects.get(id=pk)
    serializer=DocumentSerializer(document,many=False)
    
    return Response(serializer.data)

@api_view(['DELETE'])
def delete_document(request, pk):
    try:
        document = Document.objects.get(id=pk)
        document.delete()

        return Response(
            {"message": "Document deleted successfully"}
        )

    except Document.DoesNotExist:
        return Response(
            {"error": "Document not found"},
            status=404
        )