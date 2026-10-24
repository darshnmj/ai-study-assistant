export async function UploadPdf(formdata) {
  const response = await fetch("/api/documents/upload/", {
    method: "POST",
    body: formdata,
  });

  if (!response.ok) {
    throw new Error("Failed to upload PDF");
  }

  return response.json();
}

export async function GenerateSummary(documentID) {
  const response = await fetch("/api/ai/summarize-pdf/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ document_id: documentID }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate summary");
  }
  return response.json();
}

export async function GenerateMcqs(documentID) {
  const response = await fetch("/api/ai/generate-mcqs/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ document_id: documentID }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate MCQs");
  }

  return response.json();
}

export async function AskQuestion(documentID,question) {
  const response = await fetch("/api/ai/ask-question/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      document_id: documentID,
      question,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to answer question");
  }

  return response.json();
}


export function downloadTextFile(content,filename){
    const blob=new Blob([content],{
         type: "text/plain;charset=utf-8",
    });

    const url=URL.createObjectURL(blob)
    const link=document.createElement('a')

    link.href=url
    link.download=filename
    link.click()

    URL.revokeObjectURL(url)
}


export async function GetDocument(documentID) {
  const response = await fetch(`/api/documents/${documentID}/`);

  if (!response.ok) {
    throw new Error("Failed to load document details");
  }

  return response.json();
}


export async function DeleteDocument(documentID) {
  const response = await fetch(
    `/api/documents/${documentID}/delete/`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete document");
  }

  return response.json();
}
