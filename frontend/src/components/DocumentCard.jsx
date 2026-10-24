import { Link } from "react-router-dom";
import { DeleteDocument } from "../services/api";

export default function DocumentCard({ document, onDelete }) {
  async function handleDelete() {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${document.title}"?`,
    );

    if (!confirmDelete) return;

    try {
      await DeleteDocument(document.id);
      onDelete(document.id);
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="document-card">
      <div className="document-card-icon" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8M8 17h8" />
        </svg>
      </div>

      <div className="document-card-info">
        <span className="document-card-label">PDF DOCUMENT</span>
        <h3>{document.title}</h3>
      </div>

      <div className="document-card-actions">
        <Link to={`/documents/${document.id}`}>
          Open Document <span aria-hidden="true">↗</span>
        </Link>

        <button type="button" className="delete-button" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
