/**
 * Static content for the Inventory Demand Forecasting case study page.
 */

export const forecastHero = {
  title: "Inventory Demand Forecasting",
  summary:
    "Time-series demand forecasting for retail: predict next-day product demand using historical sales, lags, rolling statistics, and business features. Supports inventory and supply chain planning.",
  category: "Machine Learning · Time Series Regression",
  businessRelevance:
    "Reduces stock-outs and overstock by predicting demand at store–item level. Enables data-driven replenishment and promotion planning.",
  stackSummary: "Python, scikit-learn, Pandas, lag/rolling features, chronological split, FastAPI, next-day horizon.",
};

export const forecastBusinessContext = {
  title: "Business context",
  points: [
    "Retailers need to balance inventory: too little causes lost sales, too much ties up capital and increases waste.",
    "Demand varies by store, item, season, promotions, and day of week. Forecasting supports replenishment and promotion decisions.",
    "Next-day demand predictions can drive automated reorder points and short-term labor planning.",
  ],
};

export const forecastDataset = {
  title: "Dataset",
  description:
    "Daily sales records (retail_sales.csv) with date, store_id, item_id, sales, price, promo, and optional weekday/month. Target variable: sales (next-day prediction).",
};

export const forecastFeatureEngineering = {
  title: "Feature engineering",
  time: "day_of_week, month, week_of_year, day_of_month, year, is_weekend",
  lags: "lag_1, lag_7, lag_14, lag_30 (past values only; no leakage)",
  rolling: "rolling_mean_7, rolling_mean_30, rolling_std_30",
  entity: "store_id, item_id (categorical)",
  business: "price, promo",
};

export const forecastModeling = {
  title: "Modeling strategy",
  description:
    "Regression model (e.g. Random Forest) on tabular time-series features. Chronological 80/20 split; no future information in feature construction.",
};

export const forecastEvaluation = {
  title: "Evaluation metrics",
  metrics: ["MAE (Mean Absolute Error)", "RMSE (Root Mean Squared Error)", "MAPE (Mean Absolute Percentage Error)"],
};
