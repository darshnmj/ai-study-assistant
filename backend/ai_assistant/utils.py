from pypdf import PdfReader
from django.conf import settings
from google import genai
import json

def extract_pdf_text(pdf_file):

    reader=PdfReader(pdf_file)
    text=""

    for page in reader.pages:
        text+=page.extract_text() or ""

    return text

def test_pdf_extraction(document_id):
    # from pathlib import Path
    # pdf_path=Path('demo.pdf')

    from documents.models import Document
    document=Document.objects.get(id=document_id)
    
    with document.pdf_file.open('rb') as file:
        text=extract_pdf_text(file)
    
    print(text)
    return text
    
    
def generate_mcqs_from_text(text):
    client=genai.Client(
        api_key=settings.GEMINI_API_KEY
    )
    
    prompt = f"""
    Generate 5 multiple-choice questions based on the study material below.

    Return the result as a JSON array. Each question must contain:
    - question
    - options: four answer choices
    - answer

    Use only the information in the study material.

    Study material:
    {text}
    """
    response=client.models.generate_content(
        model="gemini-3.8-flash",
        contents=prompt
    )
    
    return json.loads(
        response.text.strip()
        .removeprefix("```json")
        .removesuffix("```")
        .strip()
    )
    
def answer_question_from_text(text,question):
    client=genai.Client(
        api_key=settings.GEMINI_API_KEY
    )
    
    prompt = (
        "Answer the user's question using the study material below. "
        "Explain the answer in simple language. "
        "If the answer is not available in the study material, "
        "clearly say that the material does not contain the answer.\n\n"
        f"Study material:\n{text}\n\n"
        f"Question: {question}"
    )

    response=client.models.generate_content(
        model="gemini-3.8-flash",
        contents=prompt
    )
    
    return response.text