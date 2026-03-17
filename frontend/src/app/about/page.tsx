'use client';

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="abt-page-inner">
        <div className="abt-container">
          <section className="abt-hero">
            <div className="abt-hero-card">
              <div className="abt-eyebrow">About</div>
              <h1 className="abt-hero-title">Professional background</h1>
              <p className="abt-hero-text">
                AI and Machine Learning engineer focused on building production-ready ML systems, NLP tooling, retrieval-augmented generation workflows,
                analytics pipelines, and applied data products. My work combines machine learning, backend structure, and product-oriented design to turn
                models into usable systems rather than isolated experiments.
              </p>

              <div className="abt-hero-actions">
                <a href="#profile" className="abt-btn abt-btn-primary">Explore Profile</a>
                <a href="#experience" className="abt-btn abt-btn-secondary">View Experience</a>
              </div>

              <div className="abt-hero-metrics">
                <div className="abt-metric">
                  <strong>ML + AI</strong>
                  <span>Production-oriented systems across modeling, analytics, and deployment-aware design</span>
                </div>
                <div className="abt-metric">
                  <strong>Finance + NLP</strong>
                  <span>Experience spanning pension analytics, risk use cases, and language-centered systems</span>
                </div>
                <div className="abt-metric">
                  <strong>System Thinking</strong>
                  <span>Architecture, APIs, observability, and maintainable workflows</span>
                </div>
              </div>
            </div>

            <aside className="abt-hero-side">
              <div className="abt-mini-panel">
                <h4>Core profile</h4>
                <p>
                  I focus on AI systems that connect data, modeling, backend services, and interfaces into coherent, inspectable products.
                </p>
              </div>

              <div className="abt-mini-panel">
                <h4>Applied domains</h4>
                <p>
                  My work spans churn prediction, demand forecasting, pension analytics, financial risk modeling, NLP workflows, and retrieval-based assistants.
                </p>
                <div className="abt-chip-row">
                  <span className="abt-chip">Pension Analytics</span>
                  <span className="abt-chip">Risk Modeling</span>
                  <span className="abt-chip">NLP</span>
                  <span className="abt-chip">RAG</span>
                </div>
              </div>

              <div className="abt-mini-panel">
                <h4>Working style</h4>
                <p>
                  I care about modularity, clarity, reproducibility, and presenting technical work in a way that feels credible to both engineers and decision-makers.
                </p>
              </div>
            </aside>
          </section>

          <section className="abt-section" id="profile">
            <div className="abt-split">
              <div className="abt-card">
                <div className="abt-eyebrow">Profile</div>
                <h3>How I approach AI engineering</h3>
                <p>
                  My work sits at the intersection of machine learning engineering, applied analytics, NLP system design, and AI product architecture.
                  I am especially interested in systems where the challenge is not only training a model, but building the full workflow around it.
                </p>

                <div className="abt-stack-list">
                  <div className="abt-stack-item">
                    <span className="abt-stack-dot" />
                    <span>Designing ML systems across classification, forecasting, risk scoring, and analytical decision-support workflows.</span>
                  </div>
                  <div className="abt-stack-item">
                    <span className="abt-stack-dot" />
                    <span>Building NLP and LLM-powered workflows that are grounded, structured, and aligned with real user interaction.</span>
                  </div>
                  <div className="abt-stack-item">
                    <span className="abt-stack-dot" />
                    <span>Thinking in terms of pipelines, services, APIs, artifacts, evaluation, and maintainable engineering patterns.</span>
                  </div>
                  <div className="abt-stack-item">
                    <span className="abt-stack-dot" />
                    <span>Connecting technical implementation to business context, product value, and system reliability.</span>
                  </div>
                </div>
              </div>

              <div className="abt-card">
                <div className="abt-eyebrow">Beyond the portfolio</div>
                <h3>Capabilities beyond the website projects</h3>
                <p>
                  The projects on this site are only one part of my profile. Beyond them, I have experience with analytical workflows, financial datasets,
                  predictive modeling, ETL-style data processing, structured experimentation, and translating business questions into measurable ML or analytics tasks.
                </p>

                <div className="abt-highlight-row">
                  <span className="abt-highlight-pill abt-pill-purple">Predictive Analytics</span>
                  <span className="abt-highlight-pill abt-pill-blue">ETL &amp; Data Pipelines</span>
                  <span className="abt-highlight-pill abt-pill-green">Financial Data Analysis</span>
                  <span className="abt-highlight-pill abt-pill-amber">Deployment-aware Design</span>
                </div>
              </div>
            </div>
          </section>

          <section className="abt-section" id="experience">
            <div className="abt-card">
              <div className="abt-eyebrow">Professional experience</div>
              <h3>Experience at Ayandehsaz Pension Fund</h3>
              <p>
                In addition to portfolio projects, I have worked on real analytical and predictive tasks in the pension and financial domain. That experience strengthened my ability to work with business-sensitive data, quantitative workflows, and production-minded analytics.
              </p>

              <div className="abt-experience-grid">
                <div className="abt-experience-card">
                  <div className="abt-experience-top">
                    <h4>Ayandehsaz Pension Fund</h4>
                    <div className="abt-experience-meta">Data Science / Analytics / ML-oriented work</div>
                  </div>
                  <p>
                    Worked on financial and pension-related analytical tasks involving large-scale datasets, predictive analysis, trend interpretation,
                    and support for portfolio monitoring and risk-related evaluation.
                  </p>
                </div>

                <div className="abt-experience-card">
                  <div className="abt-experience-top">
                    <h4>Type of work delivered</h4>
                    <div className="abt-experience-meta">Applied analytics in financial context</div>
                  </div>
                  <p>
                    Built Python-based analytical workflows, data processing pipelines, and predictive analysis logic for working with historical financial indicators,
                    pension-related information, and decision-support style reporting.
                  </p>
                </div>

                <div className="abt-experience-card">
                  <div className="abt-experience-top">
                    <h4>What that experience added</h4>
                    <div className="abt-experience-meta">Practical business exposure</div>
                  </div>
                  <p>
                    It expanded my understanding of how ML and analytics fit into real organizations, especially in cases where interpretability, data quality,
                    structured processing, and business reliability matter as much as raw model performance.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="abt-section" id="focus-areas">
            <div className="abt-card">
              <div className="abt-eyebrow">Focus areas</div>
              <h3>Where I spend most of my attention</h3>
              <p>
                My strongest interest is in AI systems that combine data, modeling, backend logic, and usable interfaces into a coherent product-like experience.
              </p>

              <div className="abt-focus-grid">
                <div className="abt-focus-card">
                  <h4>End-to-end ML systems</h4>
                  <p>
                    Building full ML workflows from dataset understanding and feature work to evaluation, serving, and monitoring.
                  </p>
                </div>

                <div className="abt-focus-card">
                  <h4>NLP and LLM-powered assistants</h4>
                  <p>
                    Designing question answering, summarization, text processing, and assistant experiences with grounding and traceability.
                  </p>
                </div>

                <div className="abt-focus-card">
                  <h4>Retrieval-Augmented Generation</h4>
                  <p>
                    Creating document-aware AI systems where chunking, embeddings, retrieval quality, and evidence visibility are central.
                  </p>
                </div>

                <div className="abt-focus-card">
                  <h4>MLOps, observability, and reliability</h4>
                  <p>
                    Structuring artifacts, dashboards, registries, and engineering patterns that make ML systems easier to trust and maintain.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="abt-section">
            <div className="abt-summary-panel">
              <div className="abt-eyebrow">Portfolio summary</div>
              <h2 className="abt-section-title">What the full profile says</h2>
              <p className="abt-section-text">
                Across both portfolio projects and professional work, the common thread is systems thinking: using data and machine learning to build structured,
                useful, and explainable tools rather than isolated demos.
              </p>

              <div className="abt-summary-grid">
                <div className="abt-summary-box">
                  <strong>Machine Learning</strong>
                  <span>Classification, forecasting, financial analytics, and predictive modeling with real workflow awareness</span>
                </div>

                <div className="abt-summary-box">
                  <strong>NLP Systems</strong>
                  <span>Question answering, document interaction, and language-centered assistant design</span>
                </div>

                <div className="abt-summary-box">
                  <strong>Financial Context</strong>
                  <span>Experience working with pension and finance-related analytical problems and structured datasets</span>
                </div>

                <div className="abt-summary-box">
                  <strong>AI Product Mindset</strong>
                  <span>Focus on modularity, observability, backend structure, and turning models into polished systems</span>
                </div>
              </div>
            </div>
          </section>

          <section className="abt-section">
            <div className="abt-split">
              <div className="abt-card">
                <div className="abt-eyebrow">Selected strengths</div>
                <h3>What I bring technically</h3>
                <p>
                  I am most effective in environments where modeling depth and engineering structure both matter.
                </p>

                <div className="abt-stack-list">
                  <div className="abt-stack-item">
                    <span className="abt-stack-dot" />
                    <span>Ability to move from raw business problem to analytical framing, model design, and implementation workflow.</span>
                  </div>
                  <div className="abt-stack-item">
                    <span className="abt-stack-dot" />
                    <span>Strong interest in backend structure, services, API thinking, modular folders, and maintainable system design.</span>
                  </div>
                  <div className="abt-stack-item">
                    <span className="abt-stack-dot" />
                    <span>Comfortable combining data analysis, predictive logic, and interface design into a complete technical story.</span>
                  </div>
                  <div className="abt-stack-item">
                    <span className="abt-stack-dot" />
                    <span>Careful about clarity, presentation, and making technical work understandable for broader audiences.</span>
                  </div>
                </div>
              </div>

              <div className="abt-card">
                <div className="abt-eyebrow">Direction</div>
                <h3>Where I want to keep growing</h3>
                <p>
                  I want to continue moving deeper into ML engineering and AI systems roles where I can work on production-quality tools,
                  reliable pipelines, and applied AI products with real business impact.
                </p>

                <div className="abt-roadmap-grid">
                  <div className="abt-roadmap-step">
                    <strong>Expand production AI architecture</strong>
                    <span>Push further into scalable APIs, orchestration, observability, and stronger deployment patterns.</span>
                  </div>

                  <div className="abt-roadmap-step">
                    <strong>Strengthen finance and decision-support systems</strong>
                    <span>Build more advanced analytical and predictive solutions in financial and operational environments.</span>
                  </div>

                  <div className="abt-roadmap-step">
                    <strong>Build stronger RAG and assistant systems</strong>
                    <span>Improve retrieval quality, evidence handling, and user-facing AI experiences grounded in real documents and data.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="abt-footer">
            © 2026 Mohammad Amiri — AI Systems Portfolio
          </footer>
        </div>
      </div>
    </div>
  );
}
