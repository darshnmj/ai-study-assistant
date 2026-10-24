import { useState } from "react";
import { AskQuestion } from "../services/api";

export default function QuestionAnswerPanel({ documentID }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");

  const handleAskQuestion = async () => {
    if (!question.trim()) {
      setMessage("Please enter a question.");
      return;
    }

    try {
      setMessage("Getting answer...");
      setAnswer("");
      const data = await AskQuestion(documentID, question);
      setAnswer(data.answer);
      setMessage("");
      
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section className="question-answer-panel">
    <div className="ai-tool-heading">
      <div className="ai-tool-icon question-tool-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="25" height="25" fill="none"
          stroke="currentColor" strokeWidth="1.7"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.2-4.2A8.5 8.5 0 1 1 21 11.5Z" />
          <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.7-2.5 2-2.5 3.5M12 16h.01" />
        </svg>
      </div>
      <div>
        <span className="ai-tool-eyebrow">LEARN WITH AI</span>
        <h2>Ask a Question</h2>
        <p>Get answers based on the content of your uploaded PDF.</p>
      </div>
    </div>

    <div className="question-input-area">
      <label htmlFor="document-question">What would you like to understand?</label>
      <input
        id="document-question"
        type="text"
        placeholder="e.g. Explain the main concepts in simple words..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleAskQuestion();
        }}
      />
      <button
        type="button"
        className="ai-primary-button ask-ai-button"
        onClick={handleAskQuestion}
      >
        <span>Ask AI</span>
        <span className="ai-button-arrow" aria-hidden="true">↗</span>
      </button>
    </div>

    {message && (
      <p className="ai-status-message" role="status">
        {message}
      </p>
    )}

    {answer && (
      <div className="answer-content">
        <div className="answer-result-header">
          <div className="answer-avatar" aria-hidden="true">✦</div>
          <div>
            <strong>AI Study Assistant</strong>
            <span>Answer from your study material</span>
          </div>
        </div>

        <div className="answer-result-text">
          {answer}
        </div>
      </div>
    )}

    {!answer && !message && (
      <div className="question-empty-state">
        <div className="question-empty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="27" height="27" fill="none"
            stroke="currentColor" strokeWidth="1.6"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
            <circle cx="12" cy="12" r="5" />
            <path d="m10.5 12 1 1 2-2" />
          </svg>
        </div>
        <strong>Your answers start here</strong>
        <p>Ask a specific question to explore your study material.</p>
      </div>
    )}
  </section>
  );
}
