from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response

from openai import OpenAI
from google import genai
from google.genai import errors

from django.conf import settings

from .utils import extract_pdf_text,generate_mcqs_from_text,answer_question_from_text

from documents.models import Document

import logging
logger = logging.getLogger(__name__)


@api_view(['POST'])
def generate_ai_response(request):
    prompt=request.data.get('prompt')

    if not prompt:
        return Response(
            {"error": "Prompt is required"},
            status=400
        )
    
    try:
        client=genai.Client(
                api_key=settings.GEMINI_API_KEY
                )
            
        response = client.models.generate_content(
            model="gemini-3.8-flash",
            contents=prompt
            )
        
            
        return Response({
        "response": response.text
        })
        
    except errors.APIError:
        return Response(
            {"error": "AI service is temporarily unavailable. Please try again."},
            status=503
        )
        
    except Exception:
        logger.exception("Unexpected error in AI endpoint")
        return Response(
            {"error": "Something went wrong. Please try again."},
            status=500
        )

@api_view(['POST'])
def generate_pdf_summary(request):
    document_id=request.data.get('document_id')

    if not document_id :
        return Response(
            {"error": "Document ID is required"},
            status=400
        )
    try:
        document=Document.objects.get(id=document_id)
        
        with document.pdf_file.open('rb') as pdf_file:
            extracted_text=extract_pdf_text(pdf_file)

        if not extracted_text.strip() :
            return Response(
                {"error": "No readable text found in this PDF."},
                status=400
            )
        
        client=genai.Client(
            api_key=settings.GEMINI_API_KEY
        )
        
        prompt = f"""
            You are a helpful study assistant.

            Create a clear, well-organized summary of the following study material.

            Follow this format:

            # Summary

            ## Overview
            Briefly explain the main topic.

            ## Key Concepts
            Explain the most important concepts using bullet points.

            ## Important Details
            Include important facts, definitions, and examples.

            ## Conclusion
            Summarize the main takeaway.

            Instructions:
            - Use simple English.
            - Use clear headings and bullet points.
            - Keep paragraphs short.
            - Use only information from the provided material.
            - Do not invent facts.
            - Return the summary in Markdown format.

            Study material:
            {extracted_text}
            """
        
        response=client.models.generate_content(
            model="gemini-3.8-flash",
            contents=prompt
        )
        return Response({
            "document_id": document.id,
            "summary": response.text
        })
        
    except errors.APIError as e:
        print("Gemini API error:", e)
        return Response(
            {"error": "AI service is temporarily unavailable. Please try again."},
            status=503
        )
    
    except Document.DoesNotExist:
        return Response(
            {"error": "Document not found"},
            status=404
        )
    
    except Exception:
        logger.exception("PDF summary generation failed")
        return Response(
            {"error": "Unable to generate the PDF summary."},
            status=500
        )
        
@api_view(['POST'])   
def generate_pdf_mcqs(request):
    document_id=request.data.get('document_id')
    
    if not document_id :
        return Response(
            {"error": "Document ID is required"},
            status=400
        )
        
    try:
        document=Document.objects.get(id=document_id)
        
        with document.pdf_file.open('rb') as pdf_file:
            extracted_text=extract_pdf_text(pdf_file)
        
        if not extracted_text.strip():
            return Response(
                {"error": "No readable text found in this PDF."},
                status=400
            )
            
        mcqs=generate_mcqs_from_text(extracted_text)
        
        return Response({
            "document_id": document.id,
            "mcqs": mcqs
        })
        
    except Document.DoesNotExist:
        return Response(
            {"error": "Document not found"},
            status=404
        )
        
    except Exception:
        logger.exception("MCQ generation failed")
        return Response(
            {"error": "Unable to generate MCQs."},
            status=500
        )


@api_view(['POST'])
def ask_pdf_question(request):
    document_id=request.data.get('document_id')
    question=request.data.get('question')

    if not document_id:
        return Response(
            {"error": "Document ID is required"},
            status=400
        )
    
    if not question or not question.strip():
        return Response(
            {"error": "Question is required"},
            status=400
        )
        
    try:
        document=Document.objects.get(id=document_id)

        with document.pdf_file.open('rb') as pdf_file:
            extracted_text=extract_pdf_text(pdf_file)
        
        if not extracted_text.strip():
            return Response(
                {"error": "No readable text found in this PDF."},
                status=400
            )
        
        answer=answer_question_from_text(extracted_text,question)

        return Response({
            "document_id": document.id,
            "question": question,
            "answer": answer
        })
    
    except Document.DoesNotExist:
        return Response(
            {"error": "Document not found"},
            status=404
        )
        
    except Exception:
        logger.exception("PDF question answering failed")
        return Response(
            {"error": "Unable to answer the PDF question."},
            status=500
        )