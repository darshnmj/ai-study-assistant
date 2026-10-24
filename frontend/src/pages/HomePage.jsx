import Layout from "../components/Layout";

export default function HomePage() {
  return (
    <Layout>
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-content">
          <div className="home-announcement">
            <span className="home-announcement-dot"></span>
            YOUR PERSONAL AI STUDY SPACE
          </div>

          <h1>
            Study smarter.
            <br />
            <span>Understand more.</span>
          </h1>

          <p className="home-hero-description">
            Turn your PDFs into clear summaries, practice questions,
            and helpful answers. Spend less time organizing notes
            and more time understanding what you learn.
          </p>

          <div className="home-hero-actions">
            <a href="/upload" className="home-primary-link">
              Upload your PDF
              <span aria-hidden="true">↗</span>
            </a>
            <a href="/documents" className="home-secondary-link">
              Explore documents
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="home-trust-note">
            <span className="home-trust-check">✓</span>
            <span>Summaries</span>
            <span className="home-trust-separator">·</span>
            <span>MCQ practice</span>
            <span className="home-trust-separator">·</span>
            <span>AI answers</span>
          </div>
        </div>

        <div className="home-hero-visual" aria-hidden="true">
          <div className="home-orbit home-orbit-one"></div>
          <div className="home-orbit home-orbit-two"></div>

          <div className="home-floating-card home-floating-card-top">
            <span className="home-floating-icon summary-floating-icon">✦</span>
            <div>
              <strong>Smart summaries</strong>
              <span>Complex ideas, simplified</span>
            </div>
            <span className="home-floating-check">✓</span>
          </div>

          <div className="home-preview-card">
            <div className="home-preview-topbar">
              <div className="home-preview-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>YOUR STUDY WORKSPACE</span>
            </div>

            <div className="home-preview-document">
              <div className="home-preview-file-icon">
                <svg viewBox="0 0 24 24" width="27" height="27" fill="none"
                  stroke="currentColor" strokeWidth="1.7"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6M8 13h8M8 17h6" />
                </svg>
              </div>
              <div className="home-preview-file-info">
                <strong>Study material.pdf</strong>
                <span>Ready to explore</span>
              </div>
              <span className="home-preview-file-status">PDF</span>
            </div>

            <div className="home-preview-divider"></div>

            <div className="home-preview-section-label">YOUR AI TOOLS</div>

            <div className="home-preview-tool">
              <span className="home-preview-tool-icon preview-summary">✦</span>
              <div>
                <strong>PDF Summary</strong>
                <span>Key ideas at a glance</span>
              </div>
              <span className="home-preview-arrow">↗</span>
            </div>

            <div className="home-preview-tool">
              <span className="home-preview-tool-icon preview-mcq">✓</span>
              <div>
                <strong>Practice MCQs</strong>
                <span>Check your understanding</span>
              </div>
              <span className="home-preview-arrow">↗</span>
            </div>

            <div className="home-preview-tool">
              <span className="home-preview-tool-icon preview-question">?</span>
              <div>
                <strong>Ask AI</strong>
                <span>Explore concepts in depth</span>
              </div>
              <span className="home-preview-arrow">↗</span>
            </div>
          </div>

          <div className="home-floating-card home-floating-card-bottom">
            <span className="home-insight-icon">✧</span>
            <div>
              <strong>Learn at your pace</strong>
              <span>Your material, made useful</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-features">
        <div className="home-section-heading">
          <span className="home-section-eyebrow">ONE PDF. MORE POSSIBILITIES.</span>
          <h2>Everything you need to study with clarity.</h2>
          <p>
            Turn your existing study material into a more useful
            and interactive learning experience.
          </p>
        </div>

        <div className="home-feature-grid">
          <article className="home-feature-card">
            <div className="home-feature-icon feature-summary">✦</div>
            <span className="home-feature-number">01 / SUMMARIZE</span>
            <h3>Clear summaries</h3>
            <p>
              Get the important ideas from lengthy PDFs in a
              concise, easier-to-review format.
            </p>
          </article>

          <article className="home-feature-card">
            <div className="home-feature-icon feature-mcq">✓</div>
            <span className="home-feature-number">02 / PRACTICE</span>
            <h3>Practice questions</h3>
            <p>
              Create multiple-choice questions from your material
              to reinforce what you've learned.
            </p>
          </article>

          <article className="home-feature-card">
            <div className="home-feature-icon feature-qa">?</div>
            <span className="home-feature-number">03 / EXPLORE</span>
            <h3>Answers with AI</h3>
            <p>
              Ask questions about your study material and get
              explanations to help you understand concepts.
            </p>
          </article>
        </div>
      </section>

      <section className="home-cta">
        <div className="home-cta-mark">✦</div>
        <div className="home-cta-copy">
          <h2>Ready to make your next study session count?</h2>
          <p>Start with a PDF and let your learning take shape.</p>
        </div>
        <a href="/upload" className="home-primary-link">
          Get started <span aria-hidden="true">↗</span>
        </a>
      </section>
    </div>
  </Layout>
  );
}
