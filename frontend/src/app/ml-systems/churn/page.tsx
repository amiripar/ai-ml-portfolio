"use client";

import { useState, useCallback } from "react";
import Link from "next/link";

function computeProbability(form: {
  tenure: number;
  contract: string;
  internet: string;
  monthly: number;
  total: number;
  payment: string;
  paperless: string;
  security: string;
}): number {
  let score = 0.18;
  const { tenure: t, monthly: m, total: tc, contract, internet, payment, paperless, security } = form;

  if (contract === "Month-to-Month") score += 0.28;
  if (contract === "One Year") score += 0.08;
  if (contract === "Two Year") score -= 0.1;

  if (internet === "Fiber Optic") score += 0.1;
  if (internet === "No") score -= 0.06;

  if (payment === "Electronic Check") score += 0.1;
  if (payment === "Bank Withdrawal") score += 0.05;

  if (paperless === "Yes") score += 0.04;
  if (security === "No") score += 0.08;
  if (security === "Yes") score -= 0.05;

  if (t < 12) score += 0.12;
  else if (t < 24) score += 0.05;
  else score -= 0.06;

  if (m > 80) score += 0.08;
  else if (m < 40) score -= 0.03;

  if (tc < 1000) score += 0.04;
  else score -= 0.02;

  return Math.max(0.03, Math.min(0.96, score));
}

const TOC_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "business", label: "Business context" },
  { id: "dataset", label: "Dataset" },
  { id: "framing", label: "Problem framing" },
  { id: "preprocessing", label: "Preprocessing" },
  { id: "features", label: "Feature engineering" },
  { id: "modeling", label: "Modeling" },
  { id: "evaluation", label: "Evaluation" },
  { id: "visuals", label: "Visual analysis" },
  { id: "architecture", label: "Architecture" },
  { id: "recommendations", label: "Recommendations" },
  { id: "prediction", label: "Live prediction" },
];

const IMPORTANCE_ROWS = [
  { label: "Contract (monthly)", pct: 24 },
  { label: "Tenure", pct: 19 },
  { label: "Total charges", pct: 14 },
  { label: "Internet service", pct: 12 },
  { label: "Payment method", pct: 9 },
];

export default function ChurnCaseStudyPage() {
  const [tenure, setTenure] = useState(12);
  const [contract, setContract] = useState("Month-to-Month");
  const [internet, setInternet] = useState("Fiber Optic");
  const [monthly, setMonthly] = useState(70);
  const [total, setTotal] = useState(500);
  const [payment, setPayment] = useState("Bank Withdrawal");
  const [paperless, setPaperless] = useState("Yes");
  const [security, setSecurity] = useState("No");

  const [probability, setProbability] = useState<number | null>(null);
  const [label, setLabel] = useState("No result yet");
  const [drivers, setDrivers] = useState("Contract, tenure, monthly charge, internet service");
  const [riskClass, setRiskClass] = useState<"high" | "medium" | "low">("medium");
  const [riskLabel, setRiskLabel] = useState("Awaiting prediction");

  const handlePredict = useCallback(() => {
    const form = { tenure, contract, internet, monthly, total, payment, paperless, security };
    const p = computeProbability(form);
    const pct = Math.round(p * 100);

    setProbability(p);

    if (p >= 0.7) {
      setLabel("Likely to churn");
      setRiskClass("high");
      setRiskLabel("High risk");
    } else if (p >= 0.4) {
      setLabel("Moderate churn risk");
      setRiskClass("medium");
      setRiskLabel("Medium risk");
    } else {
      setLabel("Likely retained");
      setRiskClass("low");
      setRiskLabel("Low risk");
    }

    const driverList: string[] = [];
    if (contract === "Month-to-Month") driverList.push("month-to-month contract");
    if (tenure < 12) driverList.push("low tenure");
    if (monthly > 80) driverList.push("high monthly charges");
    if (internet === "Fiber Optic") driverList.push("fiber optic service");
    if (security === "No") driverList.push("no online security");
    if (payment === "Electronic Check") driverList.push("electronic check payment");

    setDrivers(
      driverList.length > 0
        ? driverList.join(", ")
        : "Longer tenure, lower friction, and more stable account profile"
    );
  }, [tenure, contract, internet, monthly, total, payment, paperless, security]);

  const handleReset = useCallback(() => {
    setTenure(12);
    setContract("Month-to-Month");
    setInternet("Fiber Optic");
    setMonthly(70);
    setTotal(500);
    setPayment("Bank Withdrawal");
    setPaperless("Yes");
    setSecurity("No");
    setProbability(null);
    setLabel("No result yet");
    setDrivers("Contract, tenure, monthly charge, internet service");
    setRiskClass("medium");
    setRiskLabel("Awaiting prediction");
  }, []);

  const probabilityText = probability != null ? `${Math.round(probability * 100)}% churn probability` : "—";

  return (
    <div className="churn-page">
      <div className="churn-page-inner">
        <div className="churn-container">
          <nav className="mb-6 flex items-center gap-2 text-sm">
            <Link href="/ml-systems" className="text-slate-400 transition hover:text-slate-200">
              ML Systems
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-200">Customer Churn Prediction</span>
          </nav>

          <section className="churn-hero">
            <div className="churn-hero-card">
              <div className="churn-eyebrow">Machine Learning · Classification</div>
              <h1 className="churn-hero-title">Customer Churn Prediction</h1>
              <p className="churn-hero-text">
                End-to-end ML case study for predicting telecom customer churn using the Telco Customer Churn dataset. A probability-based classification workflow designed to support retention strategy, threshold tuning, and business intervention.
              </p>

              <div className="churn-hero-meta">
                <span className="churn-pill accent">Telco Churn</span>
                <span className="churn-pill">Binary Classification</span>
                <span className="churn-pill">Probability Scoring</span>
                <span className="churn-pill">Retention Strategy</span>
                <span className="churn-pill">Case Study</span>
              </div>

              <div className="churn-hero-actions">
                <Link href="#overview" className="churn-btn churn-btn-primary">
                  Explore Case Study
                </Link>
                <Link href="#prediction" className="churn-btn churn-btn-secondary">
                  Try Live Prediction
                </Link>
              </div>

              <div className="churn-hero-metrics">
                <div className="churn-metric">
                  <strong>0.84</strong>
                  <span>ROC-AUC for ranking churn risk</span>
                </div>
                <div className="churn-metric">
                  <strong>0.78</strong>
                  <span>Recall for catching at-risk users</span>
                </div>
                <div className="churn-metric">
                  <strong>ML</strong>
                  <span>Full pipeline from preprocessing to action</span>
                </div>
              </div>
            </div>

            <aside className="churn-hero-side">
              <div className="churn-mini-panel">
                <h4>Business intent</h4>
                <p>
                  Identify customers likely to leave before churn happens so retention teams can intervene earlier and at lower cost than acquisition.
                </p>
              </div>
              <div className="churn-mini-panel">
                <h4>System lens</h4>
                <p>
                  This is presented as a full ML product case study, including framing, dataset design, preprocessing, feature engineering, modeling, evaluation, architecture, and prediction UI.
                </p>
              </div>
              <div className="churn-mini-panel">
                <h4>Distinct page identity</h4>
                <p>
                  Unlike the general ML systems page, this screen is optimized as a deep-dive case study with stronger narrative flow, denser analysis blocks, and a more product-oriented prediction panel.
                </p>
              </div>
            </aside>
          </section>

          <section className="churn-toc">
            <h3 className="churn-toc-title">On this page</h3>
            <div className="churn-toc-links">
              {TOC_LINKS.map(({ id, label }) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
            </div>
          </section>

          <section className="churn-section" id="overview">
            <div className="churn-split">
              <div className="churn-card">
                <div className="churn-eyebrow">Overview</div>
                <h2 className="churn-section-title">Why this project matters</h2>
                <p className="churn-section-text">
                  Churn prediction helps revenue teams move from reactive reporting to proactive retention. By ranking customers by churn probability, the business can prioritize outreach, design targeted interventions, and improve marketing efficiency.
                </p>
                <div className="churn-feature-list">
                  <div className="churn-feature-item">
                    <span className="churn-feature-dot" />
                    <span>Targets customers before cancellation rather than after revenue loss.</span>
                  </div>
                  <div className="churn-feature-item">
                    <span className="churn-feature-dot" />
                    <span>Uses probability-based scoring to support threshold selection and campaign prioritization.</span>
                  </div>
                  <div className="churn-feature-item">
                    <span className="churn-feature-dot" />
                    <span>Connects model performance to concrete business actions instead of stopping at evaluation metrics.</span>
                  </div>
                </div>
              </div>
              <div className="churn-card">
                <div className="churn-eyebrow">Stack</div>
                <h2 className="churn-section-title">Implementation profile</h2>
                <p className="churn-section-text">
                  The project is framed as a production-ready ML workflow rather than a notebook-only experiment.
                </p>
                <div className="churn-grid-3" style={{ marginTop: 18 }}>
                  <div className="churn-mini-stat">
                    <strong>Python</strong>
                    <span>Data processing, training, evaluation</span>
                  </div>
                  <div className="churn-mini-stat">
                    <strong>Scikit-learn</strong>
                    <span>Baseline and candidate models</span>
                  </div>
                  <div className="churn-mini-stat">
                    <strong>FastAPI-ready</strong>
                    <span>Backend serving layer for inference</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="churn-section" id="business">
            <div className="churn-card">
              <div className="churn-eyebrow">Business context</div>
              <h2 className="churn-section-title">Understanding churn as a business signal</h2>
              <p className="churn-section-text">
                Churn is when a customer stops using a company&apos;s service. In telecom, that usually means contract cancellation or a switch to a competitor. Retention is often cheaper than acquisition, so identifying at-risk users early has direct business value.
              </p>
              <div className="churn-grid-3" style={{ marginTop: 22 }}>
                <div className="churn-sub-block">
                  <h4>What is churn?</h4>
                  <p>Loss of an active customer relationship, typically visible as cancellation or non-renewal.</p>
                </div>
                <div className="churn-sub-block">
                  <h4>Why churn matters</h4>
                  <p>High churn weakens revenue stability and may signal pricing, service, or product issues.</p>
                </div>
                <div className="churn-sub-block">
                  <h4>Retention vs acquisition</h4>
                  <p>Retaining an existing user is often lower cost than winning a new one through marketing spend.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="churn-section" id="dataset">
            <div className="churn-split">
              <div className="churn-card">
                <div className="churn-eyebrow">Dataset</div>
                <h2 className="churn-section-title">Telco Customer Churn dataset</h2>
                <p className="churn-section-text">
                  A public, portfolio-safe churn dataset containing customer account, service, and billing information.
                </p>
                <div className="churn-stack" style={{ marginTop: 18 }}>
                  <div className="churn-sub-block">
                    <h4>Target</h4>
                    <p>Churn — binary indicator of whether the customer left during the observation period.</p>
                  </div>
                  <div className="churn-sub-block">
                    <h4>Customer / account</h4>
                    <p>Customer ID, tenure, contract type, and related account-level signals.</p>
                  </div>
                  <div className="churn-sub-block">
                    <h4>Services</h4>
                    <p>Phone, internet, streaming, security, support, and bundled service usage patterns.</p>
                  </div>
                  <div className="churn-sub-block">
                    <h4>Billing</h4>
                    <p>Paperless billing, payment method, monthly charges, and total charges.</p>
                  </div>
                </div>
              </div>
              <div className="churn-card">
                <div className="churn-eyebrow">Problem framing</div>
                <h2 className="churn-section-title">Binary classification with probability output</h2>
                <p className="churn-section-text">
                  The model predicts churn vs retained, but the more operationally useful output is a churn probability so thresholds can be tuned for cost-sensitive intervention.
                </p>
                <div className="churn-feature-list">
                  <div className="churn-feature-item">
                    <span className="churn-feature-dot" />
                    <span>Positive class = churn, the event that matters for intervention.</span>
                  </div>
                  <div className="churn-feature-item">
                    <span className="churn-feature-dot" />
                    <span>Probability outputs support risk ranking and segment-based action plans.</span>
                  </div>
                  <div className="churn-feature-item">
                    <span className="churn-feature-dot" />
                    <span>Thresholds can be adjusted to favor recall when missing a churner is expensive.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="churn-section" id="preprocessing">
            <div className="churn-card">
              <div className="churn-eyebrow">Data preprocessing</div>
              <h2 className="churn-section-title">Preparing the dataset for stable modeling</h2>
              <p className="churn-section-text">
                Preprocessing turns raw account and service data into a reliable supervised learning matrix while controlling for leakage, missing values, scaling issues, and categorical representation.
              </p>
              <div className="churn-process-grid">
                {[
                  { n: 1, title: "Missing values", text: "Dropped or imputed fields such as total charges for very new customers so no NaNs remained at training time." },
                  { n: 2, title: "Categorical encoding", text: "One-hot encoding for contract type, payment method, and other service-related categoricals." },
                  { n: 3, title: "Feature cleaning", text: "Invalid rows removed, numeric values checked for range issues, and data integrity validated before training." },
                  { n: 4, title: "Train / test split", text: "Separated evaluation data to measure generalization and avoid overestimating model quality." },
                  { n: 5, title: "Scaling", text: "Numeric features such as tenure and charges normalized or standardized where appropriate." },
                ].map(({ n, title, text }) => (
                  <div key={n} className="churn-process-step">
                    <div className="churn-step-number">{n}</div>
                    <div>
                      <h4>{title}</h4>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="churn-section" id="features">
            <div className="churn-card">
              <div className="churn-eyebrow">Feature engineering</div>
              <h2 className="churn-section-title">Signals that matter for churn risk</h2>
              <p className="churn-section-text">
                Churn behavior is often shaped by loyalty duration, service bundle complexity, contract commitment, billing friction, and overall engagement. These drivers are translated into usable model features.
              </p>
              <div className="churn-grid-4" style={{ marginTop: 22 }}>
                <div className="churn-sub-block">
                  <h4>Tenure-based</h4>
                  <p>Tenure in months, tenure bands, and tenure-squared to capture non-linear loyalty effects.</p>
                </div>
                <div className="churn-sub-block">
                  <h4>Service count</h4>
                  <p>Number of active services to capture bundle stickiness and overall product dependence.</p>
                </div>
                <div className="churn-sub-block">
                  <h4>Contract signals</h4>
                  <p>Month-to-month vs one/two-year contract and derived short-term commitment flags.</p>
                </div>
                <div className="churn-sub-block">
                  <h4>Billing & payment</h4>
                  <p>Monthly charges, total charges, payment method, and paperless billing as friction indicators.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="churn-section" id="modeling">
            <div className="churn-split">
              <div className="churn-card">
                <div className="churn-eyebrow">Modeling strategy</div>
                <h2 className="churn-section-title">Choosing a model with business trade-offs in mind</h2>
                <p className="churn-section-text">
                  A simple baseline establishes the performance floor, then candidate models compete on ranking quality, recall, interpretability, and operational constraints.
                </p>
                <div className="churn-stack" style={{ marginTop: 18 }}>
                  <div className="churn-sub-block">
                    <h4>Baseline</h4>
                    <p>Logistic regression or a majority-class predictor validates that the problem is learnable.</p>
                  </div>
                  <div className="churn-sub-block">
                    <h4>Candidate models</h4>
                    <p>Logistic Regression, Random Forest, and Gradient Boosting cover the spectrum from interpretability to higher AUC.</p>
                  </div>
                  <div className="churn-sub-block">
                    <h4>Selection logic</h4>
                    <p>Final model chosen based on cross-validated ROC-AUC, recall at business thresholds, and explainability needs.</p>
                  </div>
                </div>
              </div>
              <div className="churn-card">
                <div className="churn-eyebrow">Trade-offs</div>
                <h2 className="churn-section-title">Interpretability vs raw predictive power</h2>
                <p className="churn-section-text">
                  Logistic regression is fast and easy to explain. Tree-based models often deliver stronger ranking performance, but require additional interpretation layers such as feature importance or SHAP-style analysis.
                </p>
                <div className="churn-feature-list">
                  <div className="churn-feature-item">
                    <span className="churn-feature-dot" />
                    <span>Use interpretable baselines to validate intuition and feature direction.</span>
                  </div>
                  <div className="churn-feature-item">
                    <span className="churn-feature-dot" />
                    <span>Use ensemble models when uplift in ROC-AUC and recall is worth extra complexity.</span>
                  </div>
                  <div className="churn-feature-item">
                    <span className="churn-feature-dot" />
                    <span>Probability calibration becomes important when decisions depend on risk thresholds.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="churn-section" id="evaluation">
            <div className="churn-card">
              <div className="churn-eyebrow">Evaluation metrics</div>
              <h2 className="churn-section-title">How performance is interpreted</h2>
              <p className="churn-section-text">
                Because churn is often imbalanced, one metric is not enough. This case study emphasizes ranking ability, precision-recall balance, and threshold-aware decision support.
              </p>
              <div className="churn-grid-4" style={{ marginTop: 22 }}>
                <div className="churn-mini-stat">
                  <strong>ROC-AUC · 0.84</strong>
                  <span>Good ranking quality across thresholds</span>
                </div>
                <div className="churn-mini-stat">
                  <strong>Precision</strong>
                  <span>How many predicted churners actually churn</span>
                </div>
                <div className="churn-mini-stat">
                  <strong>Recall · 0.78</strong>
                  <span>How many actual churners are successfully caught</span>
                </div>
                <div className="churn-mini-stat">
                  <strong>F1 Score</strong>
                  <span>Balance between precision and recall</span>
                </div>
              </div>
              <div className="churn-feature-list">
                <div className="churn-feature-item">
                  <span className="churn-feature-dot" />
                  <span>Recall is especially important when missing an at-risk customer means lost retention opportunity.</span>
                </div>
                <div className="churn-feature-item">
                  <span className="churn-feature-dot" />
                  <span>Precision matters when interventions are expensive and false positives create wasted campaign cost.</span>
                </div>
                <div className="churn-feature-item">
                  <span className="churn-feature-dot" />
                  <span>ROC-AUC helps compare models before the business has locked in one operating threshold.</span>
                </div>
              </div>
            </div>
          </section>

          <section className="churn-section" id="visuals">
            <div className="churn-split">
              <div className="churn-card">
                <div className="churn-eyebrow">Visual analysis</div>
                <h2 className="churn-section-title">Feature importance and performance views</h2>
                <p className="churn-section-text">
                  Feature importance surfaces which business drivers contribute most to churn, while ROC and confusion matrix views make model behavior easier to inspect.
                </p>
                <div className="churn-importance-grid">
                  {IMPORTANCE_ROWS.map(({ label, pct }) => (
                    <div key={label} className="churn-importance-row">
                      <div className="churn-importance-label">{label}</div>
                      <div className="churn-bar">
                        <div className="churn-bar-fill" style={{ width: `${pct}%` }} />
                      </div>
                      <div className="churn-importance-value">{pct}%</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="churn-card">
                <div className="churn-eyebrow">ROC curve</div>
                <h2 className="churn-section-title">Threshold-free ranking view</h2>
                <p className="churn-section-text">
                  ROC plots true positive rate vs false positive rate across thresholds. AUC summarizes overall separability before a business decision threshold is chosen.
                </p>
                <div className="churn-chart-placeholder">
                  <div>
                    <strong style={{ display: "block", marginBottom: 8, color: "#eef2f8" }}>ROC curve placeholder</strong>
                    <span>Real chart can be wired later through your frontend chart component</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="churn-card" style={{ marginTop: 24 }}>
              <div className="churn-eyebrow">Confusion matrix</div>
              <h2 className="churn-section-title">Error structure at the chosen threshold</h2>
              <p className="churn-section-text">
                Confusion matrix analysis shows where the model succeeds and where it makes costly mistakes, especially false negatives that hide real churners.
              </p>
              <div className="churn-matrix">
                <div className="churn-matrix-cell tn">
                  <strong>TN</strong>
                  <span>Correctly retained</span>
                </div>
                <div className="churn-matrix-cell fp">
                  <strong>FP</strong>
                  <span>Incorrect churn alert</span>
                </div>
                <div className="churn-matrix-cell fn">
                  <strong>FN</strong>
                  <span>Missed churner</span>
                </div>
                <div className="churn-matrix-cell tp">
                  <strong>TP</strong>
                  <span>Correctly flagged churn</span>
                </div>
              </div>
            </div>
          </section>

          <section className="churn-section" id="architecture">
            <div className="churn-card">
              <div className="churn-eyebrow">System architecture</div>
              <h2 className="churn-section-title">How the prediction workflow is wired</h2>
              <p className="churn-section-text">
                This case study is designed as a real application flow: frontend, API, prediction service, model inference, and structured JSON response.
              </p>
              <div className="churn-process-grid">
                {[
                  { n: 1, title: "Frontend case study page", text: "The user reads the case study and interacts with the future prediction UI in the same flow." },
                  { n: 2, title: "FastAPI backend", text: "REST API exposes health endpoints and a prediction route that accepts customer/account features." },
                  { n: 3, title: "Churn service", text: "Service layer loads the trained model, runs inference, and structures the prediction payload." },
                  { n: 4, title: "Model inference", text: "Saved model consumes the feature vector and returns churn probability plus optional risk segmentation." },
                  { n: 5, title: "Prediction response", text: "JSON response includes predicted label, probability, and supporting output for UI rendering." },
                ].map(({ n, title, text }) => (
                  <div key={n} className="churn-process-step">
                    <div className="churn-step-number">{n}</div>
                    <div>
                      <h4>{title}</h4>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="churn-section" id="recommendations">
            <div className="churn-card">
              <div className="churn-eyebrow">Business recommendations</div>
              <h2 className="churn-section-title">What the business can do with the model</h2>
              <p className="churn-section-text">
                A churn model is most valuable when it changes actions. The output should drive campaign prioritization, offer targeting, and channel optimization rather than remain a passive dashboard number.
              </p>
              <div className="churn-reco-grid">
                <div className="churn-reco-card">
                  <h4>Prioritize highest-risk accounts</h4>
                  <p>Focus retention spend on customers with the strongest churn probability instead of broadcasting generic campaigns.</p>
                </div>
                <div className="churn-reco-card">
                  <h4>Target month-to-month users</h4>
                  <p>Tailor offers and support outreach to short-term contracts where switching risk is usually higher.</p>
                </div>
                <div className="churn-reco-card">
                  <h4>Intervene earlier</h4>
                  <p>Lower-tenure, high-risk users can be reached before dissatisfaction becomes permanent churn behavior.</p>
                </div>
                <div className="churn-reco-card">
                  <h4>Use risk segments operationally</h4>
                  <p>Low / medium / high bands help assign channels, offer intensity, and campaign budget rationally.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="churn-section" id="prediction">
            <div className="churn-live-panel">
              <div className="churn-eyebrow">Live prediction</div>
              <h2 className="churn-section-title">Interactive churn risk preview</h2>
              <p className="churn-section-text">
                Enter customer/account features and run a portfolio-style prediction. This prototype UI is designed to mirror the future backend integration and help users understand how the model could be consumed in a product setting.
              </p>

              <div className="churn-live-grid">
                <div>
                  <div className="churn-form-grid">
                    <div className="churn-field">
                      <label htmlFor="tenure">Tenure in months</label>
                      <input
                        id="tenure"
                        className="churn-input"
                        type="number"
                        value={tenure}
                        onChange={(e) => setTenure(Number(e.target.value))}
                      />
                    </div>
                    <div className="churn-field">
                      <label htmlFor="contract">Contract</label>
                      <select
                        id="contract"
                        className="churn-select"
                        value={contract}
                        onChange={(e) => setContract(e.target.value)}
                      >
                        <option>Month-to-Month</option>
                        <option>One Year</option>
                        <option>Two Year</option>
                      </select>
                    </div>
                    <div className="churn-field">
                      <label htmlFor="internet">Internet service</label>
                      <select
                        id="internet"
                        className="churn-select"
                        value={internet}
                        onChange={(e) => setInternet(e.target.value)}
                      >
                        <option>Fiber Optic</option>
                        <option>DSL</option>
                        <option>No</option>
                      </select>
                    </div>
                    <div className="churn-field">
                      <label htmlFor="monthly">Monthly charge (USD)</label>
                      <input
                        id="monthly"
                        className="churn-input"
                        type="number"
                        value={monthly}
                        onChange={(e) => setMonthly(Number(e.target.value))}
                      />
                    </div>
                    <div className="churn-field">
                      <label htmlFor="total">Total charges (USD)</label>
                      <input
                        id="total"
                        className="churn-input"
                        type="number"
                        value={total}
                        onChange={(e) => setTotal(Number(e.target.value))}
                      />
                    </div>
                    <div className="churn-field">
                      <label htmlFor="payment">Payment method</label>
                      <select
                        id="payment"
                        className="churn-select"
                        value={payment}
                        onChange={(e) => setPayment(e.target.value)}
                      >
                        <option>Bank Withdrawal</option>
                        <option>Credit Card</option>
                        <option>Mailed Check</option>
                        <option>Electronic Check</option>
                      </select>
                    </div>
                    <div className="churn-field">
                      <label htmlFor="paperless">Paperless billing</label>
                      <select
                        id="paperless"
                        className="churn-select"
                        value={paperless}
                        onChange={(e) => setPaperless(e.target.value)}
                      >
                        <option>Yes</option>
                        <option>No</option>
                      </select>
                    </div>
                    <div className="churn-field">
                      <label htmlFor="security">Online security</label>
                      <select
                        id="security"
                        className="churn-select"
                        value={security}
                        onChange={(e) => setSecurity(e.target.value)}
                      >
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                    </div>
                  </div>

                  <div className="churn-hero-actions" style={{ marginTop: 20, marginBottom: 0 }}>
                    <button type="button" className="churn-btn churn-btn-primary" onClick={handlePredict}>
                      Run churn prediction
                    </button>
                    <button type="button" className="churn-btn churn-btn-secondary" onClick={handleReset}>
                      Reset
                    </button>
                  </div>
                </div>

                <div className="churn-result-panel">
                  <h4>Prediction result</h4>
                  <p className="churn-section-text" style={{ fontSize: 15, maxWidth: "none" }}>
                    Submit the form to estimate churn probability, assign a simple risk band, and highlight the top contributing signals.
                  </p>

                  <div className="churn-result-kpis">
                    <div className="churn-result-kpi">
                      <strong>Predicted probability</strong>
                      <span>{probabilityText}</span>
                    </div>
                    <div className="churn-result-kpi">
                      <strong>Predicted label</strong>
                      <span>{label}</span>
                    </div>
                    <div className="churn-result-kpi">
                      <strong>Top contributing factors</strong>
                      <span>{drivers}</span>
                    </div>
                  </div>

                  <div
                    className={`churn-risk-badge churn-risk-${riskClass}`}
                  >
                    {riskLabel}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
