import { useParams } from "react-router-dom";
import Layout from "../components/Layout";
import SummaryPanel from "../components/SummaryPanel";
import McqPanel from "../components/McqPanel";
import QuestionAnswerPanel from "../components/QuestionAnswerPanel";
import { GetDocument } from "../services/api";
import { useState, useEffect } from "react";

export default function DocumentWorkspacePage() {
  const { id } = useParams();
  const [document, setDocument] = useState(null);

  useEffect(() => {
    async function fetchDocument() {
      try {
        const data = await GetDocument(id);
        setDocument(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchDocument();
  }, [id]);

  return (
    <Layout>
      <div className="document-workspace-page">
        <div className="workspace-heading">
          <div className="workspace-breadcrumb">
            <span>My Documents</span>
            <span className="breadcrumb-separator">/</span>
            <span>Workspace</span>
          </div>

          <div className="workspace-title-row">
            <div>
              <span className="workspace-eyebrow">AI STUDY WORKSPACE</span>
              <h1>{document?.title || "Document Workspace"}</h1>
              <p>
                Turn your study material into summaries, practice questions, and
                clear answers.
              </p>
            </div>

            <div className="workspace-document-badge">
              <span className="workspace-status-dot"></span>
              PDF DOCUMENT
            </div>
          </div>

          <div className="workspace-overview">
            <div className="workspace-overview-icon">✦</div>
            <div>
              <strong>Your study space, all in one place</strong>
              <p>
                Generate a summary, test your knowledge with MCQs, or ask
                questions about your document.
              </p>
            </div>
          </div>
        </div>

        <div className="workspace-tools-heading">
          <div>
            <h2>Study tools</h2>
            <p>Choose a tool to start learning from your PDF.</p>
          </div>
          <span className="workspace-document-id">Document ID: {id}</span>
        </div>

        <div className="workspace-tools">
          <section className="workspace-tool workspace-summary">
            <SummaryPanel documentID={id} documentTitle={document?.title} />
          </section>

          <section className="workspace-tool workspace-mcqs">
            <McqPanel documentID={id} documentTitle={document?.title} />
          </section>

          <section className="workspace-tool workspace-questions">
            <QuestionAnswerPanel documentID={id} />
          </section>
        </div>
      </div>
    </Layout>
  );
}
