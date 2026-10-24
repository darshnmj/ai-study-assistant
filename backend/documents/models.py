from django.db import models

# Create your models here.

class Document(models.Model):
    title=models.TextField(max_length=255)
    pdf_file=models.FileField(upload_to='pdfs/')
    created=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title