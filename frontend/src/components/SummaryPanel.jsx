import { useState } from "react";
import { GenerateSummary, downloadTextFile } from "../services/api";
import ReactMarkdown from "react-markdown";

export default function SummaryPanel({ documentID, documentTitle }) {
  const [summary, setSummary] = useState("");
  const [message, setMessage] = useState("");
  const handleGenerateSummary = async () => {
    try {
      setMessage("Generating summary...");
      const data = await GenerateSummary(documentID);
      setSummary(data.summary);
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleDownloadSummary = () => {
    const filename = `${documentTitle?.replace(/\.pdf$/i, "_summary") || "summary"}.txt`;
    downloadTextFile(summary, filename);
  };
  return (
    <section className="summary-panel">
      <div className="ai-tool-heading">
        <div className="ai-tool-icon summary-tool-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width="25"
            height="25"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
            <path d="M14 3v6h5M9 13h6M9 17h6" />
          </svg>
        </div>
        <div>
          <span className="ai-tool-eyebrow">UNDERSTAND FASTER</span>
          <h2>PDF Summary</h2>
          <p>Turn lengthy study material into clear, useful notes.</p>
        </div>
      </div>

      <button
        type="button"
        className="ai-primary-button"
        onClick={handleGenerateSummary}
      >
        <span aria-hidden="true">✦</span>
        Generate Summary
        <span className="ai-button-arrow" aria-hidden="true">
          ↗
        </span>
      </button>

      {message && (
        <p className="ai-status-message" role="status">
          {message}
        </p>
      )}

      {summary && (
        <div className="summary-result">
          <div className="summary-result-header">
            <div>
              <span className="ai-result-eyebrow">YOUR GENERATED NOTES</span>
              <h3>Summary</h3>
            </div>
            <span className="ai-result-badge">Ready to review</span>
          </div>

          <div className="summary-content">
            <ReactMarkdown>{summary}</ReactMarkdown>
          </div>

          <div className="summary-result-footer">
            <span className="summary-footer-note">
              Review these notes alongside your original PDF.
            </span>
            <button
              type="button"
              className="ai-secondary-button"
              onClick={handleDownloadSummary}
            >
              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12m-5-5 5 5 5-5" />
                <path d="M5 17v3h14v-3" />
              </svg>
              Download Summary
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
