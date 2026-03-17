'use client';

const IMPORTANCE_ROWS = [
  { label: 'Contract', pct: 40, value: '4.0%' },
  { label: 'Senior Citizen', pct: 17, value: '1.7%' },
  { label: 'Tenure in Months', pct: 16, value: '1.6%' },
  { label: 'Dependents', pct: 15, value: '1.5%' },
  { label: 'is_month_to_month', pct: 12, value: '1.2%' },
  { label: 'Payment Method', pct: 9, value: '0.9%' },
  { label: 'Monthly Charge', pct: 7, value: '0.7%' },
  { label: 'service_count', pct: 6, value: '-0.6%' },
  { label: 'Unlimited Data', pct: 5, value: '-0.5%' },
  { label: 'Premium Tech Support', pct: 5, value: '-0.5%' },
  { label: 'Internet Service', pct: 4, value: '-0.4%' },
  { label: 'tenure_group', pct: 4, value: '-0.4%' },
];

export default function ObservabilityPage() {
  return (
    <div className="observability-page">
      <div className="obs-page-inner">
        <div className="obs-container">
          <section className="obs-hero">
            <div className="obs-hero-card">
              <div className="obs-eyebrow">ML Observability</div>
              <h1 className="obs-hero-title">Model metrics &amp; insights</h1>
              <p className="obs-hero-text">
                Centralized dashboard for inspecting ML model metrics, artifacts, and interpretation signals. Artifact-driven and model-agnostic,
                so new projects can register their outputs and become observable without rebuilding the interface layer.
              </p>

              <div className="obs-hero-actions">
                <a href="#models" className="obs-btn obs-btn-primary">Explore Models</a>
                <a href="#dashboard" className="obs-btn obs-btn-secondary">Open Dashboard View</a>
              </div>

              <div className="obs-hero-metrics">
                <div className="obs-metric">
                  <strong>3</strong>
                  <span>Integrated ML systems</span>
                </div>
                <div className="obs-metric">
                  <strong>Artifacts</strong>
                  <span>Metrics, importance, ROC, confusion matrix, metadata</span>
                </div>
                <div className="obs-metric">
                  <strong>Registry-based</strong>
                  <span>Model-agnostic observability layer</span>
                </div>
              </div>
            </div>

            <aside className="obs-hero-side">
              <div className="obs-mini-panel">
                <h4>What this page does</h4>
                <p>
                  It provides one operational interface for inspecting evaluation results, feature signals, classification behavior, and model metadata.
                </p>
              </div>

              <div className="obs-mini-panel">
                <h4>Why it matters</h4>
                <p>
                  ML systems are more credible when their artifacts are visible, comparable, and easy to inspect after training and deployment.
                </p>
              </div>

              <div className="obs-mini-panel">
                <h4>Design intent</h4>
                <p>
                  This page functions like an internal model dashboard rather than a static portfolio section, which makes the overall site feel more production-oriented.
                </p>
              </div>
            </aside>
          </section>

          <section className="obs-toolbar">
            <div className="obs-filter-row">
              <span className="obs-filter-chip active">All models</span>
              <span className="obs-filter-chip">Classification</span>
              <span className="obs-filter-chip">Forecasting</span>
              <span className="obs-filter-chip">Registry view</span>
            </div>

            <div className="obs-toolbar-note">
              Artifact-driven inspection across churn, forecasting, and credit risk systems
            </div>
          </section>

          <section className="obs-section" id="models">
            <div className="obs-eyebrow">Models</div>
            <h2 className="obs-section-title">Registered model systems</h2>
            <p className="obs-section-text">
              Each model card exposes task type, available artifacts, and the role it plays in the portfolio. The observability layer is designed so more systems can be added later with the same interface pattern.
            </p>

            <div className="obs-models-grid">
              <article className="obs-model-card churn">
                <div className="obs-model-top">
                  <span className="obs-model-type classification">Classification</span>
                </div>
                <h3>Customer Churn Prediction</h3>
                <p>
                  Binary classification model for identifying at-risk customers and supporting retention action planning.
                </p>
                <div className="obs-artifact-row">
                  <span className="obs-artifact-tag">metrics</span>
                  <span className="obs-artifact-tag">feature_importance</span>
                  <span className="obs-artifact-tag">roc</span>
                  <span className="obs-artifact-tag">confusion_matrix</span>
                </div>
              </article>

              <article className="obs-model-card forecasting">
                <div className="obs-model-top">
                  <span className="obs-model-type forecasting">Forecasting</span>
                </div>
                <h3>Inventory Demand Forecasting</h3>
                <p>
                  Next-day demand prediction system for store-item planning and inventory control workflows.
                </p>
                <div className="obs-artifact-row">
                  <span className="obs-artifact-tag">metrics</span>
                  <span className="obs-artifact-tag">feature_importance</span>
                  <span className="obs-artifact-tag">forecast_series</span>
                  <span className="obs-artifact-tag">metadata</span>
                </div>
              </article>

              <article className="obs-model-card risk">
                <div className="obs-model-top">
                  <span className="obs-model-type classification">Classification</span>
                </div>
                <h3>Credit Risk Prediction</h3>
                <p>
                  Default risk scoring system for lending decisions, risk bands, and explainable screening.
                </p>
                <div className="obs-artifact-row">
                  <span className="obs-artifact-tag">metrics</span>
                  <span className="obs-artifact-tag">feature_importance</span>
                  <span className="obs-artifact-tag">roc</span>
                  <span className="obs-artifact-tag">confusion_matrix</span>
                </div>
              </article>
            </div>
          </section>

          <section className="obs-section">
            <div className="obs-overview-grid">
              <div className="obs-card">
                <div className="obs-eyebrow">Overview</div>
                <h3>Evaluation metrics</h3>
                <p>
                  This example dashboard view is centered on the churn model. It surfaces the most important quality signals first, then connects them to interpretability and model metadata.
                </p>

                <div className="obs-kpi-grid">
                  <div className="obs-kpi-box">
                    <strong>0.8725</strong>
                    <span>ROC-AUC</span>
                  </div>
                  <div className="obs-kpi-box">
                    <strong>0.7003</strong>
                    <span>Precision</span>
                  </div>
                  <div className="obs-kpi-box">
                    <strong>0.5561</strong>
                    <span>Recall</span>
                  </div>
                  <div className="obs-kpi-box">
                    <strong>0.6200</strong>
                    <span>F1 Score</span>
                  </div>
                </div>
              </div>

              <div className="obs-card">
                <div className="obs-eyebrow">Observability stack</div>
                <h3>How this layer is structured</h3>
                <p>
                  The page acts like a registry-driven dashboard that reads artifacts and renders them consistently across multiple ML projects.
                </p>

                <div className="obs-stack-list">
                  <div className="obs-stack-item">
                    <span className="obs-stack-dot" />
                    <span>Model registry provides available systems and artifact locations.</span>
                  </div>
                  <div className="obs-stack-item">
                    <span className="obs-stack-dot" />
                    <span>Metrics and plot-ready data are loaded from saved JSON or serialized outputs.</span>
                  </div>
                  <div className="obs-stack-item">
                    <span className="obs-stack-dot" />
                    <span>UI components stay stable even when the underlying model or task changes.</span>
                  </div>
                  <div className="obs-stack-item">
                    <span className="obs-stack-dot" />
                    <span>New projects can integrate by publishing compatible artifacts to the registry.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="obs-section" id="dashboard">
            <div className="obs-dashboard-grid">
              <div className="obs-metrics-panel">
                <div className="obs-card">
                  <div className="obs-eyebrow">Metrics</div>
                  <h3>Model performance snapshot</h3>
                  <p>
                    These evaluation metrics summarize the churn model&apos;s classification quality and make it easy to compare tradeoffs across systems.
                  </p>

                  <div className="obs-metric-board">
                    <div className="obs-metric-tile">
                      <strong>0.8725</strong>
                      <span>roc_auc</span>
                    </div>
                    <div className="obs-metric-tile">
                      <strong>0.7003</strong>
                      <span>precision</span>
                    </div>
                    <div className="obs-metric-tile">
                      <strong>0.5561</strong>
                      <span>recall</span>
                    </div>
                    <div className="obs-metric-tile">
                      <strong>0.6200</strong>
                      <span>f1</span>
                    </div>
                  </div>
                </div>

                <div className="obs-card">
                  <div className="obs-eyebrow">Feature importance</div>
                  <h3>Top drivers for churn prediction</h3>
                  <p>
                    The most influential features show which customer attributes are most associated with churn behavior in this model.
                  </p>

                  <div className="obs-importance-grid">
                    {IMPORTANCE_ROWS.map((row) => (
                      <div key={row.label} className="obs-importance-row">
                        <div className="obs-importance-label">{row.label}</div>
                        <div className="obs-bar">
                          <div className="obs-bar-fill" style={{ width: `${row.pct}%` }} />
                        </div>
                        <div className="obs-importance-value">{row.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="obs-card">
                <div className="obs-eyebrow">Visual analysis</div>
                <h3>ROC, confusion matrix, and metadata</h3>
                <p>
                  This side of the dashboard combines threshold-independent quality, threshold-specific outcomes, and model registry details in one operator-facing view.
                </p>

                <div className="obs-roc-card">
                  <div className="obs-chart-head">
                    <h4>ROC curve</h4>
                    <span className="obs-chart-chip">FPR vs TPR</span>
                  </div>

                  <div className="obs-roc-box">
                    <div className="obs-roc-axis-y">
                      <span>1.0</span>
                      <span>0.8</span>
                      <span>0.6</span>
                      <span>0.4</span>
                      <span>0.2</span>
                      <span>0.0</span>
                    </div>

                    <svg className="obs-roc-svg" viewBox="0 0 1000 320" preserveAspectRatio="none" aria-label="ROC chart">
                      <line className="obs-roc-diagonal" x1="60" y1="270" x2="930" y2="28" />
                      <polyline className="obs-roc-curve" points="60,270 78,230 95,195 112,168 130,145 150,126 175,108 202,93 230,82 262,72 300,64 348,58 404,52 470,47 545,42 635,38 745,34 930,30" />
                    </svg>

                    <div className="obs-roc-axis-x">
                      <span>0.0</span>
                      <span>0.2</span>
                      <span>0.4</span>
                      <span>0.6</span>
                      <span>0.8</span>
                      <span>1.0</span>
                    </div>
                  </div>

                  <div className="obs-legend">
                    <div className="obs-legend-item">
                      <span className="obs-legend-line roc" />
                      <span>Model ROC</span>
                    </div>
                    <div className="obs-legend-item">
                      <span className="obs-legend-line random" />
                      <span>Random baseline</span>
                    </div>
                  </div>
                </div>

                <div className="obs-matrix">
                  <div className="obs-matrix-cell obs-tn">
                    <strong>946</strong>
                    <span>TN</span>
                  </div>
                  <div className="obs-matrix-cell obs-fp">
                    <strong>89</strong>
                    <span>FP</span>
                  </div>
                  <div className="obs-matrix-cell obs-fn">
                    <strong>166</strong>
                    <span>FN</span>
                  </div>
                  <div className="obs-matrix-cell obs-tp">
                    <strong>208</strong>
                    <span>TP</span>
                  </div>
                </div>

                <div className="obs-meta-grid">
                  <div className="obs-meta-item">
                    <strong>Slug</strong>
                    <span>churn</span>
                  </div>
                  <div className="obs-meta-item">
                    <strong>Name</strong>
                    <span>Customer Churn Prediction</span>
                  </div>
                  <div className="obs-meta-item">
                    <strong>Type</strong>
                    <span>classification</span>
                  </div>
                  <div className="obs-meta-item">
                    <strong>Artifact availability</strong>
                    <span>metrics, feature_importance, roc, confusion_matrix</span>
                  </div>
                </div>

                <div className="obs-insight-list">
                  <div className="obs-insight-item">
                    <span className="obs-insight-dot" />
                    <span>Contract type is the strongest signal shaping churn decisions in this model.</span>
                  </div>
                  <div className="obs-insight-item">
                    <span className="obs-insight-dot" />
                    <span>Tenure and month-to-month behavior reinforce the importance of lifecycle-related risk.</span>
                  </div>
                  <div className="obs-insight-item">
                    <span className="obs-insight-dot" />
                    <span>The registry metadata allows the observability layer to stay generic while still showing model-specific details.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="obs-footer">
            © 2026 Mohammad Amiri — AI Systems Portfolio
          </footer>
        </div>
      </div>
    </div>
  );
}
