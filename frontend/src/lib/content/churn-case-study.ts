/**
 * Static content for the Customer Churn case study page.
 * Keeps the page component focused on layout; content lives here.
 */

export const churnHero = {
  title: "Customer Churn Prediction",
  summary:
    "End-to-end ML case study for predicting telecom customer churn using the Telco Customer Churn dataset. Binary classification with a full pipeline from preprocessing to evaluation and business recommendations.",
  category: "Machine Learning · Classification",
  businessRelevance:
    "Supports retention strategy by identifying at-risk customers before they leave, enabling targeted interventions and lower cost than acquisition.",
  stackSummary: "Python, scikit-learn, Pandas, FastAPI (backend ready), binary classification, probability-based risk scoring.",
};

export const churnBusinessContext = {
  title: "Business context",
  sections: [
    {
      heading: "What is churn?",
      body: "Churn is when a customer stops using a company's product or service. In telecom, this typically means the customer cancels their contract or switches to a competitor.",
    },
    {
      heading: "Why churn matters",
      body: "Losing customers directly impacts revenue and growth. In competitive markets, churn rates are a key performance indicator; high churn often signals product, pricing, or service issues.",
    },
    {
      heading: "Retention vs acquisition",
      body: "Retention is usually cheaper than acquisition. Predicting who is likely to churn allows the business to focus retention efforts (offers, support, incentives) on the right customers, improving ROI on retention campaigns.",
    },
    {
      heading: "How prediction supports decisions",
      body: "A churn model outputs either a binary flag (churn / no churn) or a risk score. Teams can prioritize high-risk accounts, design segment-specific campaigns, and measure the impact of interventions over time.",
    },
  ],
};

export const churnDataset = {
  title: "Dataset",
  source: "Telco Customer Churn (public, portfolio-safe dataset).",
  targetVariable: "Churn — binary indicator of whether the customer left in the observation period.",
  featureGroups: [
    { name: "Customer/account", examples: "CustomerID, tenure, contract type." },
    { name: "Services", examples: "Phone, multiple lines, internet, streaming, etc." },
    { name: "Account & payment", examples: "Paperless billing, payment method, monthly charges, total charges." },
  ],
  classificationFraming: "Binary classification: positive class = churn (customer left), negative class = retained.",
  relevance: "The dataset is well-suited for churn prediction because it combines tenure, contract, service usage, and billing — all strong signals of retention risk in telecom.",
};

export const churnProblemFraming = {
  title: "Problem framing",
  binaryClassification: "We treat churn prediction as a binary classification problem: for each customer, the model predicts churn (1) or no churn (0).",
  positiveClass: "The positive class is churn — the event we care about detecting.",
  predictionObjective: "The goal is to rank customers by churn risk and, where possible, provide a calibrated probability so the business can set thresholds (e.g. act on risk > 0.5).",
  probabilityImportance: "Probability-based risk estimation is important: it allows prioritization (highest risk first) and supports cost-sensitive decisions (e.g. only contact when expected value of intervention exceeds cost).",
};

export const churnPreprocessing = {
  title: "Data preprocessing",
  steps: [
    "Missing values: dropped or imputed (e.g. total charges for very new customers) so that no NaNs remain for model input.",
    "Categorical encoding: one-hot or target encoding for contract type, payment method, and other categoricals; label encoding where order matters.",
    "Feature cleaning: invalid or duplicate rows removed; numeric columns checked for outliers and scaled if needed.",
    "Train/test split: time-based or random split to evaluate generalization; stratification on the target to keep class balance.",
    "Scaling: numeric features (e.g. tenure, charges) normalized or standardized so model training is stable and comparable across features.",
  ],
};

export const churnFeatureEngineering = {
  title: "Feature engineering",
  groups: [
    {
      name: "Tenure-based",
      description: "Tenure in months, tenure bands (e.g. 0–12, 12–24, 24+), and tenure-squared to capture non-linear effects of loyalty.",
    },
    {
      name: "Service count",
      description: "Number of services (e.g. phone + internet + streaming) to capture engagement and bundle stickiness.",
    },
    {
      name: "Contract signals",
      description: "Contract type (month-to-month vs one/two year) and derived flags for short-term commitment.",
    },
    {
      name: "Billing & payment",
      description: "Monthly and total charges, payment method (electronic, mailed check, etc.), paperless billing — all indicative of friction or satisfaction.",
    },
    {
      name: "Usage & engagement",
      description: "Usage-based features (if available), e.g. call duration, data usage, or number of support tickets, to capture engagement and satisfaction.",
    },
  ],
};

export const churnModeling = {
  title: "Modeling strategy",
  baseline: "A simple baseline (e.g. logistic regression or majority-class predictor) establishes a performance floor and helps validate that the problem is learnable.",
  candidates: "Candidate models include Logistic Regression (interpretable), Random Forest (robust, feature importance), and Gradient Boosting (often best AUC).",
  selection: "The final model is chosen by cross-validated metrics (e.g. ROC-AUC, recall at a chosen threshold) and operational constraints (latency, interpretability).",
  tradeoffs: "Trade-offs: logistic regression is interpretable and fast; tree-based models often yield higher AUC but are harder to explain without tools like SHAP or feature importance.",
};

export const churnMetrics = {
  title: "Evaluation metrics",
  metrics: [
    { name: "ROC-AUC", description: "Measures ranking quality across all thresholds; suitable for imbalanced churn and threshold-free comparison." },
    { name: "Precision", description: "Of those predicted as churn, how many actually churned; important when intervention cost is high." },
    { name: "Recall", description: "Of all churners, how many we correctly flag; critical so we do not miss at-risk customers." },
    { name: "F1 Score", description: "Harmonic mean of precision and recall; balances both when a single summary metric is needed." },
  ],
  recallImportance: "Recall is especially important in churn: missing at-risk customers (false negatives) means lost retention opportunities. Probability outputs allow tuning the decision threshold to favor recall when needed.",
};

export const churnVisuals = {
  title: "Visual analysis",
  featureImportance: "Feature importance (from tree-based models or permutation importance) shows which drivers — e.g. contract type, tenure — matter most for churn.",
  rocCurve: "ROC curve plots true positive rate vs false positive rate across thresholds; AUC summarizes overall discriminative ability.",
  confusionMatrix: "Confusion matrix shows true positives, false positives, true negatives, and false negatives at the chosen threshold.",
};

export const churnArchitecture = {
  title: "System architecture",
  steps: [
    "Frontend page (this case study + future prediction UI)",
    "FastAPI backend (REST API for health and prediction)",
    "Churn service (loads model, runs inference, returns score and optional explanation)",
    "Model inference (saved model + feature vector → churn probability)",
    "Prediction response (JSON with prediction, probability, and optional risk band)",
  ],
};

export const churnRecommendations = {
  title: "Business recommendations",
  items: [
    "Prioritize retention campaigns for customers with the highest predicted churn probability.",
    "Target high-risk customers on month-to-month contracts with tailored offers or outreach.",
    "Intervene early for lower-tenure, high-risk users before habit and switching costs drop.",
    "Use risk segments (e.g. low / medium / high) to personalize offers and channel (e.g. email vs phone).",
  ],
};

export const churnPlaceholder = {
  title: "Live prediction",
  description:
    "Enter customer/account features below and click «Run churn prediction». You will get a churn probability, risk level (low/medium/high), and top contributing factors. Make sure the backend is running (uvicorn from the backend folder) on http://localhost:8000.",
};
