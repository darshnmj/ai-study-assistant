from rest_framework import serializers

from .models import Document

class DocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model=Document
        fields=['id','title','pdf_file','created']
        
    def validate_pdf_file(self, value):
        if not value.name.lower().endswith('.pdf'):
            raise serializers.ValidationError(
                "Only PDF files are allowed."
            )
        return value
        
        