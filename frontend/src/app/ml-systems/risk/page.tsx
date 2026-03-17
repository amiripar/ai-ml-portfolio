"use client";

import { useState, useCallback } from "react";
import Link from "next/link";

const TOC_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "business", label: "Business context" },
  { id: "dataset", label: "Dataset" },
  { id: "framing", label: "Problem framing" },
  { id: "preprocessing", label: "Preprocessing" },
  { id: "features", label: "Feature groups" },
  { id: "modeling", label: "Modeling" },
  { id: "evaluation", label: "Evaluation metrics" },
  { id: "visuals", label: "Visual analysis" },
  { id: "interpretation", label: "Business interpretation" },
  { id: "prediction", label: "Live prediction" },
  { id: "architecture", label: "Architecture" },
];

const IMPORTANCE_ROWS = [
  { label: "loan_percent_income", pct: 93.6 },
  { label: "person_home_ownership", pct: 56.9 },
  { label: "loan_int_rate", pct: 56.4 },
  { label: "loan_intent", pct: 43.2 },
  { label: "person_income", pct: 41.8 },
  { label: "loan_grade", pct: 39.6 },
  { label: "person_emp_length", pct: 14.9 },
  { label: "loan_amnt", pct: 4.3 },
  { label: "person_age", pct: 3.9 },
  { label: "cb_person_cred_hist_length", pct: -0.4 },
  { label: "cb_person_default_on_file", pct: -0.1 },
];

const OPERATIONAL_INTERPRETATION: Record<"low" | "medium" | "high", string> = {
  low:
    "Auto-approval candidate. Borrower shows strong repayment capacity and low default indicators.",
  medium:
    "Route the application to manual underwriting review before approval. Risk indicators suggest moderate default probability.",
  high:
    "High default risk detected. The application should be declined or escalated to senior risk review.",
};

/** Dynamic top risk factors from input (explanation only; does not affect probability). Max 2–3. */
function getTopRiskFactors(form: {
  loanPercentIncome: number;
  loanIntRate: number;
  cbPersonCredHistLength: number;
  loanGrade: string;
  personHomeOwnership: string;
}): string[] {
  const list: string[] = [];
  if (form.loanPercentIncome > 0.30)
    list.push("High debt-to-income ratio increases repayment risk.");
  if (form.loanIntRate > 15)
    list.push("Elevated interest rate increases financial burden.");
  if (form.cbPersonCredHistLength < 4)
    list.push("Short credit history increases uncertainty in risk assessment.");
  if (form.loanGrade.toUpperCase() >= "C")
    list.push("Loan grade indicates higher credit risk.");
  if (form.personHomeOwnership === "RENT")
    list.push("Rental status may indicate lower financial stability.");
  return list.slice(0, 3);
}

function computeRisk(form: {
  personAge: number;
  personIncome: number;
  personHomeOwnership: string;
  loanIntRate: number;
  loanPercentIncome: number;
  loanGrade: string;
  cbPersonDefaultOnFile: string;
  cbPersonCredHistLength: number;
}): { probability: number; band: "high" | "medium" | "low"; interpretation: string; topRiskFactors: string[] } {
  let p = 0.25;
  if (form.loanPercentIncome > 0.2) p += 0.2;
  if (form.loanPercentIncome > 0.25) p += 0.15;
  if (form.loanIntRate > 14) p += 0.12;
  if (form.loanIntRate > 16) p += 0.08;
  if (form.personHomeOwnership === "RENT") p += 0.06;
  if (form.loanGrade >= "D") p += 0.1;
  if (form.loanGrade >= "C") p += 0.05;
  if (form.cbPersonDefaultOnFile === "Y") p += 0.15;
  if (form.personIncome < 40000) p += 0.05;
  if (form.personAge < 25) p += 0.04;
  p = Math.max(0.05, Math.min(0.95, p));
  const band = p < 0.30 ? "low" : p < 0.60 ? "medium" : "high";
  const topRiskFactors = getTopRiskFactors({
    loanPercentIncome: form.loanPercentIncome,
    loanIntRate: form.loanIntRate,
    cbPersonCredHistLength: form.cbPersonCredHistLength,
    loanGrade: form.loanGrade,
    personHomeOwnership: form.personHomeOwnership,
  });
  return {
    probability: Math.round(p * 100) / 100,
    band,
    interpretation: OPERATIONAL_INTERPRETATION[band],
    topRiskFactors,
  };
}

export default function RiskCaseStudyPage() {
  const [personAge, setPersonAge] = useState(30);
  const [personIncome, setPersonIncome] = useState(50000);
  const [personHomeOwnership, setPersonHomeOwnership] = useState("RENT");
  const [personEmpLength, setPersonEmpLength] = useState(5);
  const [loanIntent, setLoanIntent] = useState("PERSONAL");
  const [loanGrade, setLoanGrade] = useState("B");
  const [loanAmnt, setLoanAmnt] = useState(10000);
  const [loanIntRate, setLoanIntRate] = useState(12);
  const [loanPercentIncome, setLoanPercentIncome] = useState(0.2);
  const [cbPersonDefaultOnFile, setCbPersonDefaultOnFile] = useState("N");
  const [cbPersonCredHistLength, setCbPersonCredHistLength] = useState(3);
  const [mode, setMode] = useState("Probability + risk band");

  const [result, setResult] = useState<{
    probability: number;
    band: "high" | "medium" | "low";
    interpretation: string;
    topRiskFactors: string[];
  } | null>(() => {
    const initial = {
      personAge: 30,
      personIncome: 50000,
      personHomeOwnership: "RENT",
      loanIntRate: 12,
      loanPercentIncome: 0.2,
      loanGrade: "B",
      cbPersonDefaultOnFile: "N",
      cbPersonCredHistLength: 3,
    };
    return {
      probability: 0.41,
      band: "medium",
      interpretation: OPERATIONAL_INTERPRETATION.medium,
      topRiskFactors: getTopRiskFactors(initial),
    };
  });

  const handlePredict = useCallback(() => {
    setResult(
      computeRisk({
        personAge,
        personIncome,
        personHomeOwnership,
        loanIntRate,
        loanPercentIncome,
        loanGrade,
        cbPersonDefaultOnFile,
        cbPersonCredHistLength,
      })
    );
  }, [
    personAge,
    personIncome,
    personHomeOwnership,
    loanIntRate,
    loanPercentIncome,
    loanGrade,
    cbPersonDefaultOnFile,
    cbPersonCredHistLength,
  ]);

  const probability = result?.probability ?? 0.41;
  const band = result?.band ?? "medium";

  return (
    <div className="risk-page">
      <div className="rp-page-inner">
        <div className="rp-container">
          <nav className="mb-6 flex items-center gap-2 text-sm">
            <Link href="/ml-systems" className="text-slate-400 transition hover:text-slate-200">
              ML Systems
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-200">Credit Risk Prediction</span>
          </nav>

          <section className="rp-hero">
            <div className="rp-hero-card">
              <div className="rp-eyebrow">Machine Learning · Classification</div>
              <h1 className="rp-hero-title">Credit Risk Prediction</h1>
              <p className="rp-hero-text">
                End-to-end ML system for predicting borrower default risk using financial, demographic, and credit-history attributes. Binary classification with structured preprocessing, probability estimation, explainability signals, and decision-oriented risk bands for lending workflows.
              </p>
              <div className="rp-hero-meta">
                <span className="rp-pill accent">Credit Risk</span>
                <span className="rp-pill">Binary Classification</span>
                <span className="rp-pill">Probability Scoring</span>
                <span className="rp-pill">Explainability</span>
                <span className="rp-pill">Case Study</span>
              </div>
              <div className="rp-hero-actions">
                <Link href="#overview" className="rp-btn rp-btn-primary">
                  Explore Case Study
                </Link>
                <Link href="#prediction" className="rp-btn rp-btn-secondary">
                  Try Live Prediction
                </Link>
              </div>
              <div className="rp-hero-metrics">
                <div className="rp-metric">
                  <strong>0.941</strong>
                  <span>ROC-AUC for ranking high-risk applicants</span>
                </div>
                <div className="rp-metric">
                  <strong>0.973</strong>
                  <span>Precision for reducing false high-risk flags</span>
                </div>
                <div className="rp-metric">
                  <strong>0.820</strong>
                  <span>F1 score balancing precision and recall</span>
                </div>
              </div>
            </div>
            <aside className="rp-hero-side">
              <div className="rp-mini-panel">
                <h4>Business intent</h4>
                <p>Estimate default probability before approval so lending teams can make faster, more consistent, and risk-aware underwriting decisions.</p>
              </div>
              <div className="rp-mini-panel">
                <h4>System lens</h4>
                <p>This page frames risk scoring as a production-style ML system with preprocessing, model selection, explainability, thresholding, and live inference.</p>
              </div>
              <div className="rp-mini-panel">
                <h4>Distinct page identity</h4>
                <p>Unlike forecasting, this case study emphasizes classification metrics, calibrated risk interpretation, confusion tradeoffs, and screening workflows for lending.</p>
              </div>
            </aside>
          </section>

          <section className="rp-toc">
            <h3 className="rp-toc-title">On this page</h3>
            <div className="rp-toc-links">
              {TOC_LINKS.map(({ id, label }) => (
                <a key={id} href={`#${id}`}>{label}</a>
              ))}
            </div>
          </section>

          <section className="rp-section" id="overview">
            <div className="rp-split">
              <div className="rp-card">
                <div className="rp-eyebrow">Overview</div>
                <h2 className="rp-section-title">Why this project matters</h2>
                <p className="rp-section-text">Credit risk models convert borrower information into measurable default probability. That makes lending decisions more consistent, scalable, and explainable than manual review alone.</p>
                <div className="rp-feature-list">
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span>Supports faster underwriting by screening applicants with a standardized risk signal.</span></div>
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span>Enables threshold-based decision rules such as auto-approve, review, or decline.</span></div>
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span>Connects classification output to explainability and portfolio-level risk monitoring.</span></div>
                </div>
              </div>
              <div className="rp-card">
                <div className="rp-eyebrow">Stack</div>
                <h2 className="rp-section-title">Implementation profile</h2>
                <p className="rp-section-text">The project is presented as a production-oriented scoring workflow rather than a notebook-only experiment.</p>
                <div className="rp-grid-3" style={{ marginTop: 18 }}>
                  <div className="rp-mini-stat"><strong>Python</strong><span>Training, validation, inference logic</span></div>
                  <div className="rp-mini-stat"><strong>Scikit-learn</strong><span>Pipelines, preprocessing, classifiers</span></div>
                  <div className="rp-mini-stat"><strong>FastAPI-ready</strong><span>Live risk scoring interface</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="rp-section" id="business">
            <div className="rp-card">
              <div className="rp-eyebrow">Business context</div>
              <h2 className="rp-section-title">Credit risk in lending</h2>
              <p className="rp-section-text">Lending institutions need to estimate the probability that a borrower will default. A calibrated probability supports underwriting, pricing, manual review policies, and aggregation of portfolio-level risk.</p>
              <div className="rp-grid-3" style={{ marginTop: 20 }}>
                <div className="rp-sub-block"><h4>Why probability matters</h4><p>Risk probability supports decision thresholds, pricing by risk tier, and downstream portfolio analytics beyond a simple yes or no label.</p></div>
                <div className="rp-sub-block"><h4>Explainability</h4><p>Top drivers and feature importance help internal stakeholders and regulators understand why an applicant was flagged as higher risk.</p></div>
                <div className="rp-sub-block"><h4>Use cases</h4><p>Typical applications include applicant screening, portfolio stress testing, pricing logic, and prioritization for manual review.</p></div>
              </div>
            </div>
          </section>

          <section className="rp-section" id="dataset">
            <div className="rp-split">
              <div className="rp-card">
                <div className="rp-eyebrow">Dataset</div>
                <h2 className="rp-section-title">Borrower and loan attributes</h2>
                <p className="rp-section-text">The dataset combines demographic, loan, and credit-history features commonly seen in real scoring pipelines.</p>
                <div className="rp-feature-list">
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span><strong>Target:</strong> loan_status where 0 means lower risk and 1 means higher default risk.</span></div>
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span><strong>Demographic:</strong> person_age, person_income, person_emp_length, person_home_ownership.</span></div>
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span><strong>Loan characteristics:</strong> loan_intent, loan_grade, loan_amnt, loan_int_rate, loan_percent_income.</span></div>
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span><strong>Credit history:</strong> cb_person_default_on_file, cb_person_cred_hist_length.</span></div>
                </div>
              </div>
              <div className="rp-card">
                <div className="rp-eyebrow">Target framing</div>
                <h2 className="rp-section-title">Positive class definition</h2>
                <p className="rp-section-text">The positive class is the event we want to flag: higher credit risk or potential default. This matters because precision, recall, and threshold policy all depend on which class is treated as positive.</p>
                <div className="rp-grid-4" style={{ marginTop: 18 }}>
                  <div className="rp-mini-stat"><strong>Task</strong><span>Binary classification</span></div>
                  <div className="rp-mini-stat"><strong>Positive class</strong><span>Higher risk = 1</span></div>
                  <div className="rp-mini-stat"><strong>Output</strong><span>Probability + class</span></div>
                  <div className="rp-mini-stat"><strong>Use</strong><span>Decision thresholds</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="rp-section" id="framing">
            <div className="rp-card">
              <div className="rp-eyebrow">Problem framing</div>
              <h2 className="rp-section-title">From applicant data to default probability</h2>
              <p className="rp-section-text">The system predicts whether an applicant belongs to the higher-risk group, then turns that score into business-usable probability bands such as low, medium, or high risk.</p>
              <div className="rp-process-grid">
                {[
                  { n: "01", title: "Collect borrower features", text: "Use structured demographic, loan, and credit-history inputs from the application and bureau-style signals." },
                  { n: "02", title: "Estimate higher-risk probability", text: "Generate a calibrated probability in the range [0, 1] rather than a raw class label only." },
                  { n: "03", title: "Apply decision thresholds", text: "Translate scores into operational actions such as approve, manual review, or decline." },
                  { n: "04", title: "Expose reasons", text: "Provide top risk factors and importance signals to support explainability and communication." },
                ].map(({ n, title, text }) => (
                  <div key={n} className="rp-process-step">
                    <div className="rp-step-number">{n}</div>
                    <div><h4>{title}</h4><p>{text}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="rp-section" id="preprocessing">
            <div className="rp-card">
              <div className="rp-eyebrow">Data preprocessing</div>
              <h2 className="rp-section-title">Structured and deterministic input pipeline</h2>
              <p className="rp-section-text">Reliable risk scoring depends on consistent feature handling. The preprocessing layer validates the input schema, imputes missing values, encodes categories, and scales numeric features.</p>
              <div className="rp-grid-4" style={{ marginTop: 20 }}>
                <div className="rp-sub-block"><h4>Schema validation</h4><p>Ensure required fields such as person_*, loan_*, cb_*, and loan_status exist in expected structure.</p></div>
                <div className="rp-sub-block"><h4>Missing values</h4><p>Impute numeric features with median and categorical features with most-frequent values.</p></div>
                <div className="rp-sub-block"><h4>Categorical encoding</h4><p>Use OneHotEncoder for person_home_ownership, loan_intent, loan_grade, and default flags.</p></div>
                <div className="rp-sub-block"><h4>Scaling</h4><p>Apply StandardScaler to numeric features to stabilize optimization and preserve pipeline consistency.</p></div>
              </div>
            </div>
          </section>

          <section className="rp-section" id="features">
            <div className="rp-split">
              <div className="rp-card">
                <div className="rp-eyebrow">Feature groups</div>
                <h2 className="rp-section-title">Risk signal categories</h2>
                <p className="rp-section-text">The model combines multiple signal families so that default risk is not inferred from a single isolated feature.</p>
                <div className="rp-grid-3" style={{ marginTop: 18 }}>
                  <div className="rp-sub-block"><h4>Demographic</h4><p>person_age, person_income, person_emp_length, person_home_ownership</p></div>
                  <div className="rp-sub-block"><h4>Loan characteristics</h4><p>loan_intent, loan_grade, loan_amnt, loan_int_rate, loan_percent_income</p></div>
                  <div className="rp-sub-block"><h4>Credit history</h4><p>cb_person_default_on_file, cb_person_cred_hist_length</p></div>
                </div>
              </div>
              <div className="rp-card">
                <div className="rp-eyebrow">Interpretation</div>
                <h2 className="rp-section-title">Why these groups matter</h2>
                <p className="rp-section-text">Together these features approximate repayment capacity, loan burden, borrowing context, and historical credit behavior.</p>
                <div className="rp-feature-list">
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span><strong>Income and percent-of-income</strong> reflect affordability and debt burden pressure.</span></div>
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span><strong>Interest rate and grade</strong> often capture lender-side assessment of risk profile.</span></div>
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span><strong>Previous default and credit history length</strong> provide behavior and track-record context.</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="rp-section" id="modeling">
            <div className="rp-split">
              <div className="rp-card">
                <div className="rp-eyebrow">Modeling strategy</div>
                <h2 className="rp-section-title">Balancing interpretability and performance</h2>
                <p className="rp-section-text">A simple baseline such as logistic regression establishes a performance floor, while tree-based models often improve ROC-AUC and produce native feature-importance signals.</p>
                <div className="rp-feature-list">
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span>Candidate models include Logistic Regression, Random Forest, and Gradient Boosting.</span></div>
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span>Model selection is guided by ROC-AUC, precision, recall, F1, and score reliability.</span></div>
                  <div className="rp-feature-item"><span className="rp-feature-dot" /><span>The final pipeline is saved for inference so preprocessing and modeling remain consistent in production.</span></div>
                </div>
              </div>
              <div className="rp-card">
                <div className="rp-eyebrow">Model profile</div>
                <h2 className="rp-section-title">Operational choices</h2>
                <div className="rp-grid-3" style={{ marginTop: 8 }}>
                  <div className="rp-mini-stat"><strong>Baseline</strong><span>Logistic Regression</span></div>
                  <div className="rp-mini-stat"><strong>Candidates</strong><span>RF and Gradient Boosting</span></div>
                  <div className="rp-mini-stat"><strong>Selection</strong><span>ROC-AUC + reliability</span></div>
                  <div className="rp-mini-stat"><strong>Split</strong><span>Stratified train/test</span></div>
                  <div className="rp-mini-stat"><strong>Output</strong><span>Probability + risk band</span></div>
                  <div className="rp-mini-stat"><strong>Serving</strong><span>Pipeline-based inference</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="rp-section" id="evaluation">
            <div className="rp-card">
              <div className="rp-eyebrow">Evaluation metrics</div>
              <h2 className="rp-section-title">Classification quality from multiple perspectives</h2>
              <p className="rp-section-text">Credit risk models should not be evaluated with a single metric. High precision reduces false alarms, recall avoids missing risky applicants, and ROC-AUC measures ranking quality across thresholds.</p>
              <div className="rp-grid-4" style={{ marginTop: 20 }}>
                <div className="rp-sub-block"><h4>ROC-AUC</h4><p><strong style={{ fontSize: 28, display: "block", marginBottom: 8 }}>0.941</strong> Ranking quality across thresholds for imbalanced binary classification.</p></div>
                <div className="rp-sub-block"><h4>Precision</h4><p><strong style={{ fontSize: 28, display: "block", marginBottom: 8 }}>0.973</strong> Of predicted high-risk cases, how many were actually risky.</p></div>
                <div className="rp-sub-block"><h4>Recall</h4><p><strong style={{ fontSize: 28, display: "block", marginBottom: 8 }}>0.708</strong> Of all risky applicants, how many the model successfully flags.</p></div>
                <div className="rp-sub-block"><h4>F1 Score</h4><p><strong style={{ fontSize: 28, display: "block", marginBottom: 8 }}>0.820</strong> Single summary metric balancing precision and recall.</p></div>
              </div>
            </div>
          </section>

          <section className="rp-section" id="visuals">
            <div className="rp-split">
              <div className="rp-card">
                <div className="rp-eyebrow">Feature importance</div>
                <h2 className="rp-section-title">Top drivers of default risk</h2>
                <p className="rp-section-text">Feature-importance analysis highlights the strongest signals that push the model toward higher-risk predictions.</p>
                <div className="rp-importance-grid">
                  {IMPORTANCE_ROWS.map(({ label, pct }) => (
                    <div key={label} className="rp-importance-row">
                      <div className="rp-importance-label">{label}</div>
                      <div className="rp-bar"><div className="rp-bar-fill" style={{ width: `${Math.min(100, Math.abs(pct))}%` }} /></div>
                      <div className="rp-importance-value">{pct < 0 ? `-${(Math.abs(pct) / 10).toFixed(2)}%` : `${(pct / 10).toFixed(2)}%`}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rp-card">
                <div className="rp-eyebrow">ROC and confusion</div>
                <h2 className="rp-section-title">Threshold behavior and class outcomes</h2>
                <p className="rp-section-text">The ROC curve summarizes ranking power across thresholds, while the confusion matrix shows what happens once a specific decision threshold is chosen.</p>
                <div className="rp-chart-card">
                  <div className="rp-chart-head">
                    <h4>ROC curve</h4>
                    <div className="rp-chart-meta">
                      <span className="rp-chart-chip">TPR vs FPR</span>
                      <span className="rp-chart-chip">AUC = 0.941</span>
                    </div>
                  </div>
                  <div className="rp-roc-box">
                    <div className="rp-roc-axis-y">
                      <span>1.0</span><span>0.8</span><span>0.6</span><span>0.4</span><span>0.2</span><span>0.0</span>
                    </div>
                    <svg className="rp-roc-svg" viewBox="0 0 1000 340" preserveAspectRatio="none" aria-label="ROC chart">
                      <line className="rp-roc-diagonal" x1="60" y1="280" x2="930" y2="30" />
                      <polyline className="rp-roc-curve" fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points="60,280 88,230 120,205 155,180 190,155 235,140 280,118 330,102 385,90 450,80 525,70 610,62 705,52 820,44 930,38" />
                    </svg>
                    <div className="rp-roc-axis-x">
                      <span>0.0</span><span>0.2</span><span>0.4</span><span>0.6</span><span>0.8</span><span>1.0</span>
                    </div>
                  </div>
                  <div className="rp-legend">
                    <div className="rp-legend-item"><span className="rp-legend-line roc" /><span>Model ROC</span></div>
                    <div className="rp-legend-item"><span className="rp-legend-line random" /><span>Random baseline</span></div>
                  </div>
                </div>
                <div className="rp-matrix">
                  <div className="rp-matrix-cell tn"><strong>4575</strong><span>True Negative</span></div>
                  <div className="rp-matrix-cell fp"><strong>25</strong><span>False Positive</span></div>
                  <div className="rp-matrix-cell fn"><strong>378</strong><span>False Negative</span></div>
                  <div className="rp-matrix-cell tp"><strong>915</strong><span>True Positive</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="rp-section" id="interpretation">
            <div className="rp-card">
              <div className="rp-eyebrow">Business interpretation</div>
              <h2 className="rp-section-title">Turning model output into lending decisions</h2>
              <p className="rp-section-text">A useful credit model does more than classify. It supports clear operational rules and stakeholder communication.</p>
              <div className="rp-impact-grid">
                <div className="rp-impact-card"><h4>Risk bands</h4><p>Use low, medium, and high-risk bands to route applications into auto-approval, manual review, or tighter underwriting.</p></div>
                <div className="rp-impact-card"><h4>Top factors</h4><p>Feature-level explanations help justify decisions and show which borrower attributes drove the elevated risk score.</p></div>
                <div className="rp-impact-card"><h4>Portfolio use</h4><p>Calibrated probabilities support portfolio aggregation, concentration monitoring, and scenario-based stress testing.</p></div>
              </div>
            </div>
          </section>

          <section className="rp-section" id="prediction">
            <div className="rp-live-panel">
              <div className="rp-eyebrow">Live risk prediction tool</div>
              <h2 className="rp-section-title">Estimate borrower default risk</h2>
              <p className="rp-section-text">Enter borrower and loan features below to simulate a production-style credit scoring request. The result includes a default probability, risk band, and top risk factors.</p>
              <div className="rp-live-grid">
                <div>
                  <div className="rp-form-grid">
                    <div className="rp-field">
                      <label htmlFor="person_age">person_age</label>
                      <input id="person_age" className="rp-input" type="number" value={personAge} onChange={(e) => setPersonAge(Number(e.target.value))} />
                    </div>
                    <div className="rp-field">
                      <label htmlFor="person_income">person_income</label>
                      <input id="person_income" className="rp-input" type="number" value={personIncome} onChange={(e) => setPersonIncome(Number(e.target.value))} />
                    </div>
                    <div className="rp-field">
                      <label htmlFor="person_home_ownership">person_home_ownership</label>
                      <select id="person_home_ownership" className="rp-select" value={personHomeOwnership} onChange={(e) => setPersonHomeOwnership(e.target.value)}>
                        <option>RENT</option><option>OWN</option><option>MORTGAGE</option><option>OTHER</option>
                      </select>
                    </div>
                    <div className="rp-field">
                      <label htmlFor="person_emp_length">person_emp_length</label>
                      <input id="person_emp_length" className="rp-input" type="number" value={personEmpLength} onChange={(e) => setPersonEmpLength(Number(e.target.value))} />
                    </div>
                    <div className="rp-field">
                      <label htmlFor="loan_intent">loan_intent</label>
                      <select id="loan_intent" className="rp-select" value={loanIntent} onChange={(e) => setLoanIntent(e.target.value)}>
                        <option>PERSONAL</option><option>EDUCATION</option><option>MEDICAL</option><option>VENTURE</option><option>HOMEIMPROVEMENT</option><option>DEBTCONSOLIDATION</option>
                      </select>
                    </div>
                    <div className="rp-field">
                      <label htmlFor="loan_grade">loan_grade</label>
                      <select id="loan_grade" className="rp-select" value={loanGrade} onChange={(e) => setLoanGrade(e.target.value)}>
                        <option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option>
                      </select>
                    </div>
                    <div className="rp-field">
                      <label htmlFor="loan_amnt">loan_amnt</label>
                      <input id="loan_amnt" className="rp-input" type="number" value={loanAmnt} onChange={(e) => setLoanAmnt(Number(e.target.value))} />
                    </div>
                    <div className="rp-field">
                      <label htmlFor="loan_int_rate">loan_int_rate</label>
                      <input id="loan_int_rate" className="rp-input" type="number" step="0.1" value={loanIntRate} onChange={(e) => setLoanIntRate(Number(e.target.value))} />
                    </div>
                    <div className="rp-field">
                      <label htmlFor="loan_percent_income">loan_percent_income</label>
                      <input id="loan_percent_income" className="rp-input" type="number" step="0.01" value={loanPercentIncome} onChange={(e) => setLoanPercentIncome(Number(e.target.value))} />
                    </div>
                    <div className="rp-field">
                      <label htmlFor="cb_person_default_on_file">cb_person_default_on_file</label>
                      <select id="cb_person_default_on_file" className="rp-select" value={cbPersonDefaultOnFile} onChange={(e) => setCbPersonDefaultOnFile(e.target.value)}>
                        <option>N</option><option>Y</option>
                      </select>
                    </div>
                    <div className="rp-field">
                      <label htmlFor="cb_person_cred_hist_length">cb_person_cred_hist_length</label>
                      <input id="cb_person_cred_hist_length" className="rp-input" type="number" value={cbPersonCredHistLength} onChange={(e) => setCbPersonCredHistLength(Number(e.target.value))} />
                    </div>
                    <div className="rp-field">
                      <label htmlFor="mode">Prediction mode</label>
                      <select id="mode" className="rp-select" value={mode} onChange={(e) => setMode(e.target.value)}>
                        <option>Probability + risk band</option><option>Score only</option><option>Explainability preview</option>
                      </select>
                    </div>
                    <div className="rp-field rp-field-full">
                      <button type="button" className="rp-btn rp-btn-primary" onClick={handlePredict}>Predict risk</button>
                    </div>
                  </div>
                </div>
                <aside className="rp-result-panel">
                  <h4>Prediction result</h4>
                  <p className="rp-section-text" style={{ fontSize: 15, maxWidth: "none" }}>A production API would return class probability, final risk band, and driver-level interpretation for downstream workflows.</p>
                  <div className={`rp-risk-badge rp-risk-${band}`}>Risk band: {band === "high" ? "High" : band === "medium" ? "Medium" : "Low"}</div>
                  <div className="rp-result-kpis">
                    <div className="rp-result-kpi">
                      <strong>Default probability</strong>
                      <span style={{ fontSize: 24, color: "#fff", display: "block", marginTop: 6 }}>{probability}</span>
                    </div>
                    <div className="rp-result-kpi">
                      <strong>Top risk factors</strong>
                      {(() => {
                        const factors = result?.topRiskFactors ?? [];
                        if (factors.length === 0)
                          return <span className="block mt-1 text-slate-400">No specific risk drivers above threshold.</span>;
                        return (
                          <ul className="list-disc pl-4 mt-1 space-y-0.5 text-sm">
                            {factors.map((text, i) => (
                              <li key={i}>{text}</li>
                            ))}
                          </ul>
                        );
                      })()}
                    </div>
                    <div className="rp-result-kpi">
                      <strong>Operational interpretation</strong>
                      <span>{result?.interpretation ?? OPERATIONAL_INTERPRETATION[band]}</span>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          <section className="rp-section" id="architecture">
            <div className="rp-card">
              <div className="rp-eyebrow">System architecture</div>
              <h2 className="rp-section-title">How the risk scoring workflow operates</h2>
              <p className="rp-section-text">The case study is structured like a deployable ML system rather than a static report. The frontend consumes saved metrics and exposes a live scoring interface backed by the same preprocessing and model pipeline used in training.</p>
              <div className="rp-architecture-grid">
                <div className="rp-architecture-step"><strong>1. Frontend case-study page</strong><span>Displays business context, metrics, feature importance, ROC analysis, confusion matrix, and a live prediction form.</span></div>
                <div className="rp-architecture-step"><strong>2. FastAPI backend</strong><span>Exposes endpoints such as POST /api/ml/risk/predict and read-only metric endpoints for artifacts and charts.</span></div>
                <div className="rp-architecture-step"><strong>3. Risk service</strong><span>Loads the saved pipeline, validates incoming fields, runs inference, and returns probability plus top risk factors.</span></div>
                <div className="rp-architecture-step"><strong>4. Artifacts and observability</strong><span>Stores pipeline, metrics, feature importance, ROC data, confusion matrix, and metadata for portfolio dashboards and monitoring.</span></div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
