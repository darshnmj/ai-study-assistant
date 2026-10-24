from django.urls import path
from . import views

urlpatterns = [
    path('generate/',views.generate_ai_response,name='generate-ai-response'),
    path('summarize-pdf/',views.generate_pdf_summary,name='generate-pdf-summary'),
    path('generate-mcqs/',views.generate_pdf_mcqs,name='generate-pdf-mcqs'),
    path('ask-question/',views.ask_pdf_question,name='ask-pdf-question'),
]
