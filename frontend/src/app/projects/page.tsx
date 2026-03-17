'use client';

import Link from 'next/link';

export default function ProjectsPage() {
  return (
    <div className="projects-page">
      <div className="proj-page-inner">
        <div className="proj-container">
          <section className="proj-hero">
            <div className="proj-hero-card">
              <div className="proj-eyebrow">Projects</div>
              <h1 className="proj-hero-title">Project showcase</h1>
              <p className="proj-hero-text">
                Selected projects spanning churn prediction, demand forecasting, pension risk, NLP workloads, retrieval-augmented generation,
                and applied AI systems. This page is designed as a portfolio index that connects case studies, demos, and planned systems
                under one consistent engineering narrative.
              </p>

              <div className="proj-hero-actions">
                <a href="#featured-projects" className="proj-btn proj-btn-primary">Explore Projects</a>
                <a href="#portfolio-summary" className="proj-btn proj-btn-secondary">View Portfolio Summary</a>
              </div>

              <div className="proj-hero-metrics">
                <div className="proj-metric">
                  <strong>6</strong>
                  <span>Selected portfolio projects</span>
                </div>
                <div className="proj-metric">
                  <strong>ML + NLP</strong>
                  <span>Production-oriented system coverage</span>
                </div>
                <div className="proj-metric">
                  <strong>Case Studies</strong>
                  <span>Mix of completed, demo, planned, and in-progress work</span>
                </div>
              </div>
            </div>

            <aside className="proj-hero-side">
              <div className="proj-mini-panel">
                <h4>What this page is for</h4>
                <p>
                  A structured entry point into the portfolio, showing both completed systems and forward-looking project direction.
                </p>
              </div>

              <div className="proj-mini-panel">
                <h4>Project categories</h4>
                <p>
                  The work is organized across Machine Learning, NLP, Generative AI / RAG, and applied AI product systems.
                </p>
                <div className="proj-chip-row">
                  <span className="proj-chip">Machine Learning</span>
                  <span className="proj-chip">NLP</span>
                  <span className="proj-chip">RAG</span>
                  <span className="proj-chip">Applied AI</span>
                </div>
              </div>

              <div className="proj-mini-panel">
                <h4>Portfolio signal</h4>
                <p>
                  The goal is to show depth, architecture awareness, and product thinking instead of presenting isolated notebook experiments.
                </p>
              </div>
            </aside>
          </section>

          <section className="proj-toolbar">
            <div className="proj-filter-row">
              <span className="proj-filter-chip active">All projects</span>
              <span className="proj-filter-chip">Machine Learning</span>
              <span className="proj-filter-chip">NLP</span>
              <span className="proj-filter-chip">Generative AI</span>
              <span className="proj-filter-chip">Applied AI</span>
            </div>

            <div className="proj-status-note">
              Showcase includes completed systems, live demos, planned builds, and in-progress work
            </div>
          </section>

          <section className="proj-section" id="featured-projects">
            <div className="proj-section-head">
              <div>
                <div className="proj-eyebrow">Featured portfolio</div>
                <h2 className="proj-section-title">Highlighted projects</h2>
                <p className="proj-section-text">
                  A curated selection of projects designed to show breadth across data science, ML engineering, NLP, and AI system design.
                </p>
              </div>

              <span className="proj-section-pill">Selected showcase</span>
            </div>

            <div className="proj-showcase-grid">
              <div className="proj-grid-2">
                <article className="proj-project-card ml">
                  <div className="proj-project-top">
                    <span className="proj-project-type ml">Machine Learning</span>
                    <span className="proj-status-pill proj-status-completed">Completed</span>
                  </div>

                  <h3>Customer Churn Prediction</h3>
                  <p>
                    End-to-end pipeline to identify at-risk customers and improve retention. Presented as a full ML case study with business framing,
                    preprocessing, evaluation, thresholding, and live prediction flow.
                  </p>

                  <div className="proj-stack-row">
                    <span className="proj-stack-tag">Python</span>
                    <span className="proj-stack-tag">FastAPI</span>
                    <span className="proj-stack-tag">Scikit-learn</span>
                    <span className="proj-stack-tag">Pandas</span>
                    <span className="proj-stack-tag">Featured</span>
                  </div>

                  <div className="proj-project-footer">
                    <Link href="/ml-systems/churn" className="proj-project-link">Open project case study →</Link>
                    <div className="proj-mini-kpi">Retention-focused classification workflow</div>
                  </div>
                </article>

                <article className="proj-project-card ml">
                  <div className="proj-project-top">
                    <span className="proj-project-type ml">Machine Learning</span>
                    <span className="proj-status-pill proj-status-completed">Completed</span>
                  </div>

                  <h3>Inventory Demand Forecasting</h3>
                  <p>
                    Forecasting engine to optimize stock levels and reduce lost sales. Built as a forecasting case study with lag features,
                    rolling statistics, operational metrics, and live next-day demand prediction.
                  </p>

                  <div className="proj-stack-row">
                    <span className="proj-stack-tag">Python</span>
                    <span className="proj-stack-tag">Prophet</span>
                    <span className="proj-stack-tag">XGBoost</span>
                    <span className="proj-stack-tag">Featured</span>
                    <span className="proj-stack-tag">Time Series</span>
                  </div>

                  <div className="proj-project-footer">
                    <Link href="/ml-systems/forecasting" className="proj-project-link">Open project case study →</Link>
                    <div className="proj-mini-kpi">Store-item demand planning system</div>
                  </div>
                </article>
              </div>

              <div className="proj-grid-2">
                <article className="proj-project-card nlp">
                  <div className="proj-project-top">
                    <span className="proj-project-type nlp">NLP</span>
                    <span className="proj-status-pill proj-status-demo">Demo</span>
                  </div>

                  <h3>NLP Showcase</h3>
                  <p>
                    Collection of NLP components for classification, NER, summarization, and question answering. Positioned as an interactive
                    demonstration of reusable language-processing capabilities.
                  </p>

                  <div className="proj-stack-row">
                    <span className="proj-stack-tag">Python</span>
                    <span className="proj-stack-tag">spaCy</span>
                    <span className="proj-stack-tag">Transformers</span>
                    <span className="proj-stack-tag">Featured</span>
                    <span className="proj-stack-tag">Demo</span>
                  </div>

                  <div className="proj-project-footer">
                    <Link href="/nlp-systems/showcase" className="proj-project-link">Open NLP project →</Link>
                    <div className="proj-mini-kpi">Multi-component language workload demo</div>
                  </div>
                </article>

                <article className="proj-project-card genai">
                  <div className="proj-project-top">
                    <span className="proj-project-type genai">Generative AI</span>
                    <span className="proj-status-pill proj-status-planned">Planned</span>
                  </div>

                  <h3>RAG Document Assistant</h3>
                  <p>
                    Retrieval-augmented assistant for domain-specific document Q&A. Designed to combine ingestion, retrieval, grounding,
                    and response generation for practical document intelligence workflows.
                  </p>

                  <div className="proj-stack-row">
                    <span className="proj-stack-tag">Python</span>
                    <span className="proj-stack-tag">FastAPI</span>
                    <span className="proj-stack-tag">FAISS</span>
                    <span className="proj-stack-tag">OpenAI</span>
                    <span className="proj-stack-tag">Featured</span>
                  </div>

                  <div className="proj-project-footer">
                    <Link href="/rag/document-assistant" className="proj-project-link">Open RAG project →</Link>
                    <div className="proj-mini-kpi">Domain-specific document Q&A system</div>
                  </div>
                </article>
              </div>

              <div className="proj-grid-2">
                <article className="proj-project-card applied">
                  <div className="proj-project-top">
                    <span className="proj-project-type applied">Applied AI</span>
                    <span className="proj-status-pill proj-status-planned">Planned</span>
                  </div>

                  <h3>AI Building Estimator</h3>
                  <p>
                    Applied AI system for model-driven estimation of building metrics and construction intelligence workflows. Positioned as
                    a product-facing solution rather than a narrow modeling demo.
                  </p>

                  <div className="proj-stack-row">
                    <span className="proj-stack-tag">Python</span>
                    <span className="proj-stack-tag">LightGBM</span>
                    <span className="proj-stack-tag">Applied AI</span>
                    <span className="proj-stack-tag">Featured</span>
                  </div>

                  <div className="proj-project-footer">
                    <a href="#" className="proj-project-link">Open applied AI project →</a>
                    <div className="proj-mini-kpi">Construction intelligence product concept</div>
                  </div>
                </article>

                <article className="proj-project-card ml">
                  <div className="proj-project-top">
                    <span className="proj-project-type ml">Machine Learning</span>
                    <span className="proj-status-pill proj-status-progress">In Progress</span>
                  </div>

                  <h3>Pension Risk Prediction</h3>
                  <p>
                    Risk modeling project for pension portfolios and long-term obligations. Focused on portfolio analytics, forecasting,
                    and quantitative decision support in financial contexts.
                  </p>

                  <div className="proj-stack-row">
                    <span className="proj-stack-tag">Python</span>
                    <span className="proj-stack-tag">NumPy</span>
                    <span className="proj-stack-tag">Pandas</span>
                    <span className="proj-stack-tag">In Progress</span>
                  </div>

                  <div className="proj-project-footer">
                    <Link href="/ml-systems/risk" className="proj-project-link">Open financial risk project →</Link>
                    <div className="proj-mini-kpi">Long-horizon portfolio risk modeling</div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className="proj-section" id="portfolio-summary">
            <div className="proj-summary-panel">
              <div className="proj-eyebrow">Portfolio summary</div>
              <h2 className="proj-section-title">What the project collection shows</h2>
              <p className="proj-section-text">
                Across the full portfolio, the strongest signal is not just model variety, but system thinking: business framing, reusable
                workflows, architecture awareness, and product-oriented delivery across ML and AI use cases.
              </p>

              <div className="proj-summary-grid">
                <div className="proj-summary-box">
                  <strong>Supervised ML</strong>
                  <span>Classification, forecasting, and financial risk modeling workflows</span>
                </div>

                <div className="proj-summary-box">
                  <strong>NLP Systems</strong>
                  <span>Core language tasks such as NER, QA, summarization, and text classification</span>
                </div>

                <div className="proj-summary-box">
                  <strong>RAG Direction</strong>
                  <span>Document ingestion, retrieval, grounded responses, and assistant workflows</span>
                </div>

                <div className="proj-summary-box">
                  <strong>Applied AI</strong>
                  <span>Product-style AI systems with practical operational intent and domain focus</span>
                </div>
              </div>
            </div>
          </section>

          <footer className="proj-footer">
            © 2026 Mohammad Amiri — AI Systems Portfolio
          </footer>
        </div>
      </div>
    </div>
  );
}
