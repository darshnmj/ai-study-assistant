import { useState } from "react";
import { UploadPdf } from "../services/api";

export default function PdfUpload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a PDF first.");
      setSuccess(false);
      return;
    }

    const formdata = new FormData();
    formdata.append("title", file.name);
    formdata.append("pdf_file", file);

    try {
      setUploading(true);
      setSuccess(false);
      setMessage("Uploading PDF...");

      await UploadPdf(formdata);

      setMessage("PDF uploaded successfully!");
      setSuccess(true);
      setFile(null);
    } catch (error) {
      setMessage(error.message);
      setSuccess(false);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="pdf-upload">
      <div className="upload-heading">
        <div className="upload-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width="28"
            height="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 16V4" />
            <path d="m7 9 5-5 5 5" />
            <path d="M20 16.5v2A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-2" />
          </svg>
        </div>

        <h2>Upload your study material</h2>
        <p>
          Add a PDF and turn your study material into summaries, practice
          questions, and answers.
        </p>
      </div>

      <label className="upload-dropzone">
        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={(event) => {
            const selectedFile = event.target.files?.[0];

            if (
              selectedFile &&
              ((selectedFile.type && selectedFile.type !== "application/pdf") ||
                !selectedFile.name.toLowerCase().endsWith(".pdf"))
            ) {
              setFile(null);
              setSuccess(false);
              setMessage("Please select a valid PDF file.");
              return;
            }

            setFile(selectedFile || null);
            setMessage("");
            setSuccess(false);
          }}
        />

        <span className="dropzone-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width="30"
            height="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M8 13h8M8 17h5" />
          </svg>
        </span>

        <strong>
          {file ? "Choose a different PDF" : "Click to browse files"}
        </strong>

        <span className="dropzone-description">
          {file
            ? "Select another file if needed"
            : "Select a PDF from your device"}
        </span>

        <span className="dropzone-format">PDF files only</span>
      </label>

      {file && (
        <div className="selected-file">
          <span className="selected-file-icon" aria-hidden="true">
            PDF
          </span>

          <div className="selected-file-info">
            <strong>{file.name}</strong>
            <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
          </div>

          <button
            type="button"
            className="remove-file-button"
            onClick={() => {
              setFile(null);
              setMessage("");
            }}
            aria-label="Remove selected PDF"
          >
            ×
          </button>
        </div>
      )}

      <button
        type="button"
        className="upload-submit"
        onClick={handleUpload}
        disabled={uploading}
      >
        {uploading ? "Uploading..." : "Upload PDF"}
        {!uploading && <span aria-hidden="true">↗</span>}
      </button>

      {message && (
        <p
          className={`upload-message ${success ? "is-success" : "is-error"}`}
          role="status"
        >
          {message}
        </p>
      )}
    </div>
  );
}
