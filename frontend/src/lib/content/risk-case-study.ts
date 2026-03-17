/**
 * Static content for the Credit Risk Prediction case study page.
 */

export const riskHero = {
  title: "Credit Risk Prediction",
  summary:
    "End-to-end ML system for predicting credit default risk using borrower financial attributes. Binary classification with structured preprocessing, class imbalance handling, and explainability signals for lending and portfolio risk screening.",
  category: "Machine Learning · Classification",
  businessRelevance:
    "Supports lending decisions and portfolio risk screening by estimating default probability and surfacing top risk factors, enabling consistent underwriting and regulatory-compliant explainability.",
  stackSummary:
    "Python, scikit-learn, ColumnTransformer, FastAPI, probability-based risk bands (low/medium/high), feature importance.",
};

export const riskBusinessContext = {
  title: "Business context",
  sections: [
    {
      heading: "Credit risk in lending",
      body: "Lending institutions need to estimate the probability that a borrower will default. Credit risk models support underwriting, pricing, and portfolio-level risk management.",
    },
    {
      heading: "Why probability matters",
      body: "A calibrated default probability allows setting risk-based thresholds (e.g. approve only when risk < 0.3), pricing by risk tier, and aggregating portfolio risk.",
    },
    {
      heading: "Explainability",
      body: "Regulators and internal stakeholders often require explanations for adverse decisions. Feature importance and top risk factors provide interpretable signals.",
    },
    {
      heading: "Use cases",
      body: "Applications include applicant scoring, portfolio stress testing, and screening high-risk segments for additional review or collateral.",
    },
  ],
};

export const riskDataset = {
  title: "Dataset",
  source: "Credit risk dataset (local: credit_risk_dataset.csv) with borrower and loan attributes.",
  targetVariable: "loan_status — 0 = lower risk, 1 = higher credit risk / potential default.",
  featureGroups: [
    { name: "Demographic", examples: "person_age, person_income, person_emp_length, person_home_ownership." },
    { name: "Loan characteristics", examples: "loan_intent, loan_grade, loan_amnt, loan_int_rate, loan_percent_income." },
    { name: "Credit history", examples: "cb_person_default_on_file, cb_person_cred_hist_length." },
  ],
  classificationFraming: "Binary classification: positive class = higher default risk (1), negative = lower risk (0).",
  relevance: "The dataset combines demographic, loan, and credit-bureau style features commonly used in real scoring pipelines.",
};

export const riskProblemFraming = {
  title: "Problem framing",
  binaryClassification: "We treat credit risk as binary classification: for each applicant, the model predicts lower risk (0) or higher default risk (1).",
  positiveClass: "The positive class is higher credit risk / potential default — the event we want to flag.",
  predictionObjective: "The goal is to output a calibrated default probability in [0, 1] and a risk category (low / medium / high) for decision rules.",
  probabilityImportance: "Probability allows threshold-based policies (e.g. refer to manual review when risk > 0.6) and portfolio-level risk aggregation.",
};

export const riskPreprocessing = {
  title: "Data preprocessing",
  steps: [
    "Schema validation: ensure required columns (person_*, loan_*, cb_*, loan_status) exist.",
    "Missing values: impute numeric (median) and categorical (most frequent) so the pipeline is deterministic.",
    "Numeric ranges: validate and clip where needed (e.g. age > 0, income and loan amounts >= 0).",
    "Categorical encoding: OneHotEncoder for person_home_ownership, loan_intent, loan_grade, cb_person_default_on_file.",
    "Scaling: StandardScaler for numeric features. Train/test split: stratified on loan_status.",
  ],
};

export const riskFeatureGroups = {
  title: "Feature groups",
  groups: [
    { name: "Demographic", description: "person_age, person_income, person_emp_length, person_home_ownership." },
    { name: "Loan characteristics", description: "loan_intent, loan_grade, loan_amnt, loan_int_rate, loan_percent_income." },
    { name: "Credit history", description: "cb_person_default_on_file, cb_person_cred_hist_length." },
  ],
};

export const riskModeling = {
  title: "Modeling strategy",
  baseline: "A simple baseline (e.g. logistic regression with class_weight='balanced') establishes a performance floor.",
  candidates: "Candidates: Logistic Regression, Random Forest, Gradient Boosting. Selected by ROC-AUC and probability reliability.",
  selection: "Final model chosen by ROC-AUC, precision, recall, F1, and confusion matrix; pipeline saved for inference.",
  tradeoffs: "Logistic regression is interpretable; tree-based models often yield higher AUC and built-in feature importance.",
};

export const riskMetrics = {
  title: "Evaluation metrics",
  metrics: [
    { name: "ROC-AUC", description: "Ranking quality across thresholds; standard for imbalanced binary classification." },
    { name: "Precision", description: "Of those predicted as high risk, how many actually default; reduces false alarms." },
    { name: "Recall", description: "Of all defaults, how many we flag; important to avoid missing risky applicants." },
    { name: "F1 Score", description: "Balance of precision and recall; single summary metric." },
  ],
};

export const riskVisuals = {
  title: "Visual analysis",
  featureImportance: "Feature importance (permutation or tree-based) shows which attributes drive default risk (e.g. loan_percent_income, previous default).",
  rocCurve: "ROC curve: TPR vs FPR; AUC summarizes discriminative ability.",
  confusionMatrix: "Confusion matrix (TN, FP, FN, TP) at the chosen threshold.",
};

export const riskInterpretation = {
  title: "Business interpretation",
  items: [
    "Use risk bands (low / medium / high) to route applications: e.g. auto-approve low, manual review high.",
    "Top risk factors (e.g. high loan percent of income, previous default) support explainability and customer communication.",
    "Calibrated probabilities enable portfolio-level risk aggregation and stress testing.",
  ],
};

export const riskLiveTool = {
  title: "Live risk prediction tool",
  description:
    "Enter borrower and loan features below and click «Predict risk». You will get default probability, risk level (low / medium / high), and top risk factors. Backend must be running (e.g. uvicorn) and the risk model trained.",
};

export const riskArchitecture = {
  title: "System architecture",
  steps: [
    "Frontend: case study page + live prediction form.",
    "FastAPI backend: POST /api/ml/risk/predict, GET /api/ml/risk/metrics, feature-importance, roc, confusion-matrix.",
    "Risk service: loads pipeline from models/risk/, validates input, runs inference, returns probability and top factors.",
    "Artifacts: risk_pipeline.pkl, metrics.json, feature_importance.json, roc.json, confusion_matrix.json, metadata.json.",
    "Observability: risk model registered in registry; dashboard can show metrics and charts from artifacts.",
  ],
};
