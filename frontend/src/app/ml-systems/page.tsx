import Link from "next/link";

export default function MlSystemsPage() {
  return (
    <>
      {/* Hero */}
      <section className="ml-hero">
        <div className="home-container hero-wrap">
          <div className="hero-card">
            <div className="hero-card-inner">
            <div className="eyebrow">Machine Learning</div>
            <h1 className="section-title" style={{ marginBottom: 18, maxWidth: 760 }}>
              Machine learning systems designed around measurable outcomes and production-facing artifacts.
            </h1>
            <p className="section-text" style={{ marginBottom: 28, maxWidth: 760, fontSize: 18 }}>
              This page covers the core ML systems in the portfolio: churn prediction, inventory demand forecasting, credit risk prediction, and the observability layer used to keep model behavior visible after deployment.
            </p>

            <div className="hero-actions">
              <Link href="#systems" className="btn btn-primary">
                Explore ML Systems
              </Link>
              <Link href="#observability" className="btn btn-secondary">
                View Observability
              </Link>
              <Link href="#demo" className="btn btn-secondary">
                See Interactive Demo
              </Link>
            </div>

            <div className="hero-metrics">
              <div className="metric">
                <strong>Churn</strong>
                <span>At-risk customer classification</span>
              </div>
              <div className="metric">
                <strong>Forecasting</strong>
                <span>Inventory planning and scenario analysis</span>
              </div>
              <div className="metric">
                <strong>Risk</strong>
                <span>Probability-based credit decisions</span>
              </div>
            </div>
            </div>
          </div>

          <div className="hero-side">
            <div className="mini-panel">
              <h4>Page focus</h4>
              <p>
                Applied ML systems presented as complete workflows, with business objectives, modeling logic, evaluation discipline, and operational visibility.
              </p>
              <div className="mini-stack">
                <span className="chip">Classification</span>
                <span className="chip">Forecasting</span>
                <span className="chip">Risk Modeling</span>
                <span className="chip">Observability</span>
              </div>
            </div>
            <div className="mini-panel">
              <h4>Design principle</h4>
              <p>
                Each case study should feel like a real deployable system, not a standalone notebook or isolated algorithm demo.
              </p>
            </div>
            <div className="mini-panel">
              <h4>What matters here</h4>
              <p>
                Clear targets, interpretable outputs, measurable performance, and artifacts that can support product, analytics, and operations teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core ML systems */}
      <section className="ml-section" id="systems">
        <div className="home-container">
          <div className="eyebrow">Core ML systems</div>
          <h2 className="section-title">Machine learning workflows in the portfolio</h2>
          <p className="section-text">
            These systems cover customer behavior prediction, inventory planning, credit risk estimation, and monitoring patterns for models in operation.
          </p>

          <div className="ml-grid-3">
            <article className="card ml-card">
              <div className="card-icon">CH</div>
              <div className="tag-row">
                <span className="tag">Classification</span>
                <span className="tag">Retention</span>
              </div>
              <h3>Customer Churn Prediction</h3>
              <p>
                Supervised learning pipeline to identify at-risk customers using behavioral, transactional, and engagement features. Designed for proactive retention campaigns and uplift measurement.
              </p>
              <div className="tag-row">
                <span className="chip">Behavioral data</span>
                <span className="chip">Probability scores</span>
                <span className="chip">Retention strategy</span>
              </div>
              <Link href="/ml-systems/churn" className="card-link">
                View case study →
              </Link>
            </article>

            <article className="card ml-card">
              <div className="card-icon">FD</div>
              <div className="tag-row">
                <span className="tag">Forecasting</span>
                <span className="tag">Time Series</span>
              </div>
              <h3>Inventory Demand Forecasting</h3>
              <p>
                Time-series and feature-enriched forecasting workflow to optimize inventory levels, reduce stock-outs, and support multi-horizon planning decisions.
              </p>
              <div className="tag-row">
                <span className="chip">Demand planning</span>
                <span className="chip">Scenario analysis</span>
                <span className="chip">Multi-horizon</span>
              </div>
              <Link href="/ml-systems/forecasting" className="card-link">
                View case study →
              </Link>
            </article>

            <article className="card ml-card">
              <div className="card-icon">CR</div>
              <div className="tag-row">
                <span className="tag">Risk Modeling</span>
                <span className="tag">Binary Classification</span>
              </div>
              <h3>Credit Risk Prediction</h3>
              <p>
                Binary classification system for credit default risk using borrower and loan attributes, with probability-based risk bands, explainability, and observability-compatible outputs.
              </p>
              <div className="tag-row">
                <span className="chip">Loan attributes</span>
                <span className="chip">Risk bands</span>
                <span className="chip">Explainability</span>
              </div>
              <Link href="/ml-systems/risk" className="card-link">
                View case study →
              </Link>
            </article>
          </div>

          <div className="overview-grid">
            <div className="overview-box">
              <strong>Problem definition</strong>
              <span>Each system starts with a clear predictive target and a specific business use case.</span>
            </div>
            <div className="overview-box">
              <strong>Evaluation</strong>
              <span>Performance is communicated through metrics, artifacts, and decision-relevant diagnostics.</span>
            </div>
            <div className="overview-box">
              <strong>Interpretability</strong>
              <span>Outputs are designed to be understandable by non-model consumers, not only ML practitioners.</span>
            </div>
            <div className="overview-box">
              <strong>Deployment thinking</strong>
              <span>Systems are framed with stable outputs and monitoring hooks for downstream use.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Observability */}
      <section className="ml-section" id="observability">
        <div className="home-container ml-split">
          <div className="ml-panel">
            <div className="eyebrow">ML Observability</div>
            <h2 className="section-title" style={{ fontSize: "clamp(30px, 4vw, 44px)" }}>
              Keeping model performance visible after deployment
            </h2>
            <p className="section-text" style={{ maxWidth: "none" }}>
              The observability layer brings together metrics, feature importance, ROC views, confusion matrices, and forecast tracking so model behavior remains legible over time.
            </p>

            <div className="ml-list">
              <div className="ml-list-item">
                <span className="ml-list-dot" />
                <span>Centralized dashboard patterns for model metrics and artifact review.</span>
              </div>
              <div className="ml-list-item">
                <span className="ml-list-dot" />
                <span>Feature importance and model interpretation signals to support explainability.</span>
              </div>
              <div className="ml-list-item">
                <span className="ml-list-dot" />
                <span>ROC curves and confusion matrices for threshold-aware classification evaluation.</span>
              </div>
              <div className="ml-list-item">
                <span className="ml-list-dot" />
                <span>Forecast series visualizations for demand systems and time-based performance review.</span>
              </div>
            </div>

            <div className="hero-actions" style={{ marginTop: 24, marginBottom: 0 }}>
              <Link href="/ml-systems/observability" className="btn btn-primary">
                Open Observability Dashboard
              </Link>
            </div>
          </div>

          <div className="ml-panel">
            <div className="eyebrow">Artifacts</div>
            <h2 className="section-title" style={{ fontSize: "clamp(28px, 3.8vw, 40px)" }}>
              Evaluation views used across the systems
            </h2>
            <p className="section-text" style={{ maxWidth: "none" }}>
              The goal is not only to train models but to surface the right evaluation and monitoring views so issues become visible early and decisions can be explained clearly.
            </p>

            <div className="metric-board">
              <div className="metric-box">
                <strong>ROC / PR analysis</strong>
                <p>Classification performance visualized beyond simple accuracy numbers.</p>
              </div>
              <div className="metric-box">
                <strong>Confusion matrices</strong>
                <p>Error structure inspection to support operational threshold tuning.</p>
              </div>
              <div className="metric-box">
                <strong>Feature importance</strong>
                <p>Interpretability artifacts that connect predictions back to meaningful drivers.</p>
              </div>
              <div className="metric-box">
                <strong>Forecast series</strong>
                <p>Trend and horizon-aware views for planning and anomaly inspection.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive demo */}
      <section className="ml-section" id="demo">
        <div className="home-container">
          <div className="demo-highlight">
            <div className="demo-grid">
              <div>
                <span className="ml-status">Coming Soon</span>
                <div className="eyebrow">Interactive demo</div>
                <h2 className="section-title" style={{ fontSize: "clamp(30px, 4vw, 46px)" }}>
                  Interactive churn prediction demo
                </h2>
                <p className="section-text" style={{ maxWidth: "none" }}>
                  This section is intended to host an interactive churn prediction experience where users can adjust feature values and observe model predictions and explanations in real time.
                </p>

                <div className="hero-actions" style={{ marginTop: 24, marginBottom: 0 }}>
                  <a href="#demo" className="btn btn-primary">
                    Demo Placeholder
                  </a>
                  <Link href="#systems" className="btn btn-secondary">
                    Back to ML Systems
                  </Link>
                </div>
              </div>

              <div style={{ display: "grid", gap: 16 }}>
                <div className="demo-card">
                  <h4>Planned experience</h4>
                  <p>
                    Interactive feature controls, predicted churn score, explanation panel, and a compact product-style response surface.
                  </p>
                </div>
                <div className="demo-card">
                  <h4>Current state</h4>
                  <p>
                    UI placeholder only. Model inference and backend integration are intentionally deferred to a later iteration.
                  </p>
                </div>
                <div className="demo-card">
                  <h4>Why it belongs here</h4>
                  <p>
                    It turns the page from a static ML showcase into an interactive demonstration of model-driven product UX.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ML themes */}
      <section className="ml-section">
        <div className="home-container">
          <div className="eyebrow">ML themes</div>
          <h2 className="section-title">Common technical patterns across these systems</h2>
          <p className="section-text">
            Although the use cases differ, the ML systems share a common design vocabulary around supervised learning, probabilistic outputs, operational metrics, and interpretable artifacts.
          </p>

          <div className="badge-grid">
            <span className="badge">Supervised learning</span>
            <span className="badge">Feature engineering</span>
            <span className="badge">Probability outputs</span>
            <span className="badge">Risk bands</span>
            <span className="badge">Forecasting</span>
            <span className="badge">Classification</span>
            <span className="badge">ROC curves</span>
            <span className="badge">Confusion matrices</span>
            <span className="badge">Feature importance</span>
            <span className="badge">Scenario analysis</span>
            <span className="badge">Observability</span>
            <span className="badge">Dashboard artifacts</span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="ml-section">
        <div className="home-container">
          <div className="final-cta">
            <div className="eyebrow">Continue through the portfolio</div>
            <h2 className="section-title" style={{ fontSize: "clamp(30px, 4vw, 48px)" }}>
              Move from ML systems into NLP, RAG, and broader AI workflows.
            </h2>
            <p className="section-text">
              This page focuses on the supervised ML side of the portfolio. Continue into NLP tooling, open the RAG assistant, or browse projects to see how the full AI system layers connect.
            </p>

            <div className="final-cta-actions">
              <Link href="/nlp-systems/showcase" className="btn btn-primary">
                Explore NLP Systems
              </Link>
              <Link href="/rag/document-assistant" className="btn btn-secondary">
                Open RAG Assistant
              </Link>
              <Link href="/projects" className="btn btn-secondary">
                Browse Projects
              </Link>
              <Link href="/resume" className="btn btn-secondary">
                View Resume
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
