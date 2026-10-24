import { useState } from "react";
import { GenerateMcqs, downloadTextFile } from "../services/api";

export default function McqPanel({ documentID, documentTitle }) {
  const [mcqs, setMcqs] = useState([]);
  const [message, setMessage] = useState("");

  const handleGenerateMcqs = async () => {
    try {
      setMessage("Generating MCQs...");
      const data = await GenerateMcqs(documentID);
      setMcqs(data.mcqs);
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleDownloadMcqs = async () => {
    const content = mcqs
      .map((mcq, index) => {
        return `${index + 1} . ${mcq.question} \n ${mcq.options.map((option) => `-${option}`).join("\n")}\nCorrect answer: ${mcq.answer}`;
      })
      .join("\n\n");

    const filename = `${documentTitle?.replace(/\.pdf$/i, "_mcqs") || "mcqs"}.txt`;
    downloadTextFile(content, filename);
  };

  return (
    <section className="mcq-panel">
      <div className="ai-tool-heading">
        <div className="ai-tool-icon mcq-tool-icon" aria-hidden="true">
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
            <rect x="4" y="3" width="16" height="18" rx="3" />
            <path d="m8 9 1.5 1.5L12 8M14 9h2M8 15h8M8 18h5" />
          </svg>
        </div>
        <div>
          <span className="ai-tool-eyebrow">TEST YOUR KNOWLEDGE</span>
          <h2>Practice MCQs</h2>
          <p>Generate multiple-choice questions from your study material.</p>
        </div>
      </div>

      <button
        type="button"
        className="ai-primary-button"
        onClick={handleGenerateMcqs}
      >
        <span aria-hidden="true">✦</span>
        Generate MCQs
        <span className="ai-button-arrow" aria-hidden="true">
          ↗
        </span>
      </button>

      {message && (
        <p className="ai-status-message" role="status">
          {message}
        </p>
      )}

      {mcqs.length > 0 && (
        <div className="mcq-results">
          <div className="mcq-results-header">
            <div>
              <span className="ai-result-eyebrow">YOUR PRACTICE SET</span>
              <h3>Knowledge check</h3>
            </div>
            <span className="mcq-count">
              {mcqs.length} {mcqs.length === 1 ? "QUESTION" : "QUESTIONS"}
            </span>
          </div>

          <div className="mcq-content">
            {mcqs.map((mcq, index) => (
              <article className="mcq-item" key={index}>
                <div className="mcq-question-row">
                  <span className="mcq-question-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{mcq.question}</h3>
                </div>

                <div className="mcq-options">
                  {mcq.options.map((option, optionindex) => (
                    <div className="mcq-option" key={optionindex}>
                      <span className="mcq-option-letter">
                        {String.fromCharCode(65 + optionindex)}
                      </span>
                      <span>{option}</span>
                    </div>
                  ))}
                </div>

                <div className="mcq-correct-answer">
                  <span className="mcq-answer-check" aria-hidden="true">
                    ✓
                  </span>
                  <div>
                    <span className="mcq-answer-label">Correct answer</span>
                    <p>{mcq.answer}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mcq-results-footer">
            <p>Review each answer to reinforce what you've learned.</p>
            <button
              type="button"
              className="ai-secondary-button"
              onClick={handleDownloadMcqs}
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
              Download MCQs
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
