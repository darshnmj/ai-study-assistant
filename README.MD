# AI Study Assistant

An AI-powered learning application that helps students understand their study materials using PDF documents and AI-generated learning tools.

## Features

- Upload and manage PDF documents
- Generate summaries from study materials
- Generate multiple-choice questions (MCQs)
- Ask questions about uploaded PDFs
- Download generated summaries and MCQs
- Responsive user interface

## Tech Stack

**Frontend**

- React
- Vite
- CSS

**Backend**

- Python
- Django
- Django REST Framework
- Gemini API

**Database**

- SQLite (development)

## Project Structure

```text
AIStudyAssistent/
├── backend/
│   ├── ai_assistant/
│   ├── documents/
│   ├── config/
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── package.json
│   └── index.html
├── .gitignore
└── README.md
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd AIStudyAssistent
```

### 2. Set up the backend

```bash
cd backend
python -m venv env
```

Activate the environment on Windows:

```powershell
env\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file in `backend/` and configure the required environment variables, including your Gemini API key.

Run migrations and start Django:

```bash
python manage.py migrate
python manage.py runserver
```

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Store secrets in your local `.env` file. Never commit API keys or other credentials to GitHub.

## Status

This project is under development. More features and improvements will be added.

##
