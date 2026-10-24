import Layout from "../components/Layout";
import DocumentCard from "../components/DocumentCard";
import { useEffect, useState } from "react";

export default function DocumentPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDocuments() {
      try {
        const response = await fetch("/api/documents/");

        if (!response.ok) {
          throw new Error("Failed to load documents");
        }

        const data = await response.json();
        setDocuments(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDocuments();
  }, []);

  function handleDelete(documentID) {
    setDocuments((previousDocuments) =>
      previousDocuments.filter((item) => item.id !== documentID),
    );
  }
  return (
    <Layout>
      <div className="document-page">
        <h1>My Documents</h1>

        {loading && <p>Loading documents...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && documents.length === 0 && (
          <p>No documents uploaded yet.</p>
        )}

        <div className="document-list">
          {documents.map((document) => (
            <DocumentCard
              key={document.id}
              document={document}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}
