"use client";

import { useState, useCallback } from "react";
import Link from "next/link";

const TOC_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "business", label: "Business context" },
  { id: "dataset", label: "Dataset" },
  { id: "features", label: "Feature engineering" },
  { id: "modeling", label: "Modeling" },
  { id: "evaluation", label: "Evaluation" },
  { id: "importance", label: "Feature importance" },
  { id: "visuals", label: "Forecast vs actual" },
  { id: "architecture", label: "Architecture" },
  { id: "impact", label: "Business impact" },
  { id: "forecast-tool", label: "Live forecast" },
];

const IMPORTANCE_ROWS = [
  { label: "lag_7", pct: 62 },
  { label: "lag_14", pct: 13 },
  { label: "rolling_mean_30", pct: 11 },
  { label: "promo", pct: 10 },
  { label: "day_of_week", pct: 1 },
  { label: "rolling_mean_7", pct: 1 },
  { label: "week_of_year", pct: 0.5 },
  { label: "lag_1", pct: 0.5 },
];

const PRICE_REF = 12;
const DRIVER_THRESHOLD = 0.05;

function median(arr: number[]): number {
  if (arr.length === 0) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const n = s.length;
  return n % 2 === 1 ? s[(n - 1) / 2]! : (s[n / 2 - 1]! + s[n / 2]!) / 2;
}

function clamp(x: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, x));
}

export type ForecastResult = {
  value: number;
  scenario: "high" | "medium" | "low";
  keyDrivers: string[];
  interpretation: string;
};

function computeForecast(
  salesHistory: string,
  promo: string,
  priceStr: string
): ForecastResult {
  const nums = salesHistory
    .split(",")
    .map((s) => parseFloat(s.trim()))
    .filter((n) => !Number.isNaN(n));
  const promoVal = promo === "1" ? 1 : 0;
  const price = parseFloat(priceStr);
  const priceSafe = Number.isNaN(price) || price <= 0 ? PRICE_REF : price;

  if (nums.length === 0) {
    return {
      value: 0,
      scenario: "medium",
      keyDrivers: ["no history"],
      interpretation: "No sales history provided.",
    };
  }

  let sales = [...nums];
  let hadClipping = false;

  if (sales.length < 5) {
    const avg = sales.reduce((a, b) => a + b, 0) / sales.length;
    const val = Math.round(Math.max(0, avg) * 10) / 10;
    const scenario: "high" | "medium" | "low" =
      val >= avg * 1.15 ? "high" : val <= avg * 0.9 ? "low" : "medium";
    return {
      value: val,
      scenario,
      keyDrivers: ["insufficient history (fallback to mean)"],
      interpretation: "Forecast based on short history; add more data for trend and seasonality.",
    };
  }

  const med = median(sales);
  const madVal = median(sales.map((x) => Math.abs(x - med)));
  const mad = madVal === 0 ? 1 : madVal;
  const lower = med - 4 * mad;
  const upper = med + 4 * mad;
  const salesClipped = sales.map((x) => clamp(x, lower, upper));
  if (salesClipped.some((v, i) => v !== sales[i])) hadClipping = true;
  sales = salesClipped;

  const recentWindow = sales.slice(-Math.min(7, sales.length));
  const baseline = recentWindow.reduce((a, b) => a + b, 0) / recentWindow.length;

  let trendAdj = 0;
  if (recentWindow.length >= 2) {
    const nw = recentWindow.length;
    let sumX = 0,
      sumY = 0,
      sumXY = 0,
      sumXX = 0;
    for (let i = 0; i < nw; i++) {
      sumX += i;
      sumY += recentWindow[i]!;
      sumXY += i * recentWindow[i]!;
      sumXX += i * i;
    }
    const denom = nw * sumXX - sumX * sumX;
    const slope = denom !== 0 ? (nw * sumXY - sumX * sumY) / denom : 0;
    trendAdj = clamp(slope * (nw / 2), -0.4 * baseline, 0.4 * baseline);
  }

  let seasonAdj = 0;
  if (sales.length >= 8) {
    const lag7 = sales[sales.length - 7]!;
    seasonAdj = clamp(0.5 * (lag7 - baseline), -0.25 * baseline, 0.25 * baseline);
  }

  const promoAdj = promoVal === 1 ? 0.1 * baseline : 0;
  const priceRatio = priceSafe / PRICE_REF <= 0 ? 1 : priceSafe / PRICE_REF;
  let priceAdj = -0.12 * baseline * Math.log(priceRatio);
  priceAdj = clamp(priceAdj, -0.25 * baseline, 0.25 * baseline);

  const raw = baseline + trendAdj + seasonAdj + promoAdj + priceAdj;
  let forecastVal = 0.8 * raw + 0.2 * baseline;
  forecastVal = Math.max(0, forecastVal);
  forecastVal = Math.round(forecastVal * 10) / 10;

  const scenario: "high" | "medium" | "low" =
    forecastVal >= baseline * 1.15 ? "high" : forecastVal <= baseline * 0.9 ? "low" : "medium";

  const keyDrivers: string[] = [];
  if (Math.abs(trendAdj) >= DRIVER_THRESHOLD * baseline) keyDrivers.push("trend signal");
  if (Math.abs(seasonAdj) >= DRIVER_THRESHOLD * baseline) keyDrivers.push("lag-7 pattern");
  if (promoVal === 1) keyDrivers.push("active promotion");
  if (Math.abs(priceAdj) >= DRIVER_THRESHOLD * baseline) keyDrivers.push("price effect");
  if (hadClipping) keyDrivers.push("outlier-robust smoothing");
  if (keyDrivers.length === 0) keyDrivers.push("recent baseline");

  const interpretation =
    scenario === "high"
      ? "Consider proactive replenishment; expected demand is above recent baseline."
      : scenario === "low"
        ? "Demand below recent baseline; avoid overstock and review pricing or promotion."
        : "Demand in line with recent baseline; maintain standard replenishment.";

  return { value: forecastVal, scenario, keyDrivers, interpretation };
}

export default function ForecastingPage() {
  const [storeId, setStoreId] = useState("S1");
  const [itemId, setItemId] = useState("I1");
  const [salesHistory, setSalesHistory] = useState("22, 24, 19, 25, 28, 30, 27, 26, 29, 31");
  const [price, setPrice] = useState("12.5");
  const [promo, setPromo] = useState("1");
  const [date, setDate] = useState("2024-01-15");
  const [channel, setChannel] = useState("Single next-day forecast");

  const [forecast, setForecast] = useState<ForecastResult | null>(() =>
    computeForecast("22, 24, 19, 25, 28, 30, 27, 26, 29, 31", "1", "12.5")
  );

  const handleForecast = useCallback(() => {
    setForecast(computeForecast(salesHistory, promo, price));
  }, [salesHistory, promo, price]);

  const forecastValue = forecast?.value ?? 0;
  const forecastScenario = forecast?.scenario ?? "medium";
  const forecastKeyDrivers = forecast?.keyDrivers?.join(", ") ?? "";
  const forecastInterpretation = forecast?.interpretation ?? "";

  return (
    <div className="forecasting-page">
      <div className="fc-page-inner">
        <div className="fc-container">
          <nav className="mb-6 flex items-center gap-2 text-sm">
            <Link href="/ml-systems" className="text-slate-400 transition hover:text-slate-200">
              ML Systems
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-slate-200">Inventory Demand Forecasting</span>
          </nav>

          <section className="fc-hero">
            <div className="fc-hero-card">
              <div className="fc-eyebrow">Machine Learning · Time Series Regression</div>
              <h1 className="fc-hero-title">Inventory Demand Forecasting</h1>
              <p className="fc-hero-text">
                End-to-end retail forecasting case study for predicting next-day product demand using historical sales, lag features, rolling statistics, and business signals. Designed to support replenishment decisions, inventory control, and short-term operational planning.
              </p>

              <div className="fc-hero-meta">
                <span className="fc-pill accent">Retail Forecasting</span>
                <span className="fc-pill">Time Series ML</span>
                <span className="fc-pill">Next-Day Horizon</span>
                <span className="fc-pill">Demand Planning</span>
                <span className="fc-pill">Case Study</span>
              </div>

              <div className="fc-hero-actions">
                <Link href="#overview" className="fc-btn fc-btn-primary">
                  Explore Case Study
                </Link>
                <Link href="#forecast-tool" className="fc-btn fc-btn-secondary">
                  Try Live Forecast
                </Link>
              </div>

              <div className="fc-hero-metrics">
                <div className="fc-metric">
                  <strong>2.80</strong>
                  <span>MAE for average absolute forecast error</span>
                </div>
                <div className="fc-metric">
                  <strong>3.54</strong>
                  <span>RMSE for larger error sensitivity</span>
                </div>
                <div className="fc-metric">
                  <strong>11.54%</strong>
                  <span>MAPE for relative business interpretability</span>
                </div>
              </div>
            </div>

            <aside className="fc-hero-side">
              <div className="fc-mini-panel">
                <h4>Business intent</h4>
                <p>
                  Predict near-term product demand early enough to reduce stock-outs, limit overstock, and improve store-item level planning.
                </p>
              </div>
              <div className="fc-mini-panel">
                <h4>System lens</h4>
                <p>
                  This page frames forecasting as an operational ML product, covering business context, temporal feature design, modeling, evaluation, visualization, and live prediction.
                </p>
              </div>
              <div className="fc-mini-panel">
                <h4>Distinct page identity</h4>
                <p>
                  Unlike the churn page, this case study emphasizes time-aware modeling, lag-based signals, sequential validation, and a forecast-oriented result experience.
                </p>
              </div>
            </aside>
          </section>

          <section className="fc-toc">
            <h3 className="fc-toc-title">On this page</h3>
            <div className="fc-toc-links">
              {TOC_LINKS.map(({ id, label }) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
            </div>
          </section>

          <section className="fc-section" id="overview">
            <div className="fc-split">
              <div className="fc-card">
                <div className="fc-eyebrow">Overview</div>
                <h2 className="fc-section-title">Why this project matters</h2>
                <p className="fc-section-text">
                  Demand forecasting is one of the most practical ML use cases in retail. Predicting next-day sales at store-item level helps operations teams move from reactive replenishment to data-driven planning.
                </p>
                <div className="fc-feature-list">
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span>Supports lower stock-out risk by identifying likely demand before shelves run empty.</span>
                  </div>
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span>Reduces excess inventory by aligning ordering decisions with expected near-term demand.</span>
                  </div>
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span>Connects model output to operational actions such as replenishment, promotion planning, and labor forecasting.</span>
                  </div>
                </div>
              </div>
              <div className="fc-card">
                <div className="fc-eyebrow">Stack</div>
                <h2 className="fc-section-title">Implementation profile</h2>
                <p className="fc-section-text">
                  The project is structured as a production-style forecasting workflow rather than a notebook-only analysis.
                </p>
                <div className="fc-grid-3" style={{ marginTop: 18 }}>
                  <div className="fc-mini-stat">
                    <strong>Python</strong>
                    <span>Data preparation, training, evaluation</span>
                  </div>
                  <div className="fc-mini-stat">
                    <strong>Scikit-learn</strong>
                    <span>Regression modeling on tabular features</span>
                  </div>
                  <div className="fc-mini-stat">
                    <strong>FastAPI-ready</strong>
                    <span>Forecast serving and downstream integration</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="fc-section" id="business">
            <div className="fc-card">
              <div className="fc-eyebrow">Business context</div>
              <h2 className="fc-section-title">Why demand planning needs forecasting</h2>
              <p className="fc-section-text">
                Retail demand fluctuates across stores, items, seasons, promotions, and weekdays. Manual planning or simple averages fail to capture short-term changes that materially affect inventory performance.
              </p>
              <div className="fc-grid-3" style={{ marginTop: 20 }}>
                <div className="fc-sub-block">
                  <h4>Stock-out risk</h4>
                  <p>Underestimating demand leads to missed sales, poor customer experience, and distorted store performance signals.</p>
                </div>
                <div className="fc-sub-block">
                  <h4>Overstock risk</h4>
                  <p>Overestimating demand increases carrying cost, ties up working capital, and raises the likelihood of waste or markdowns.</p>
                </div>
                <div className="fc-sub-block">
                  <h4>Operational value</h4>
                  <p>Reliable next-day forecasts improve ordering, promotion timing, and short-horizon labor planning for store operations.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="fc-section" id="dataset">
            <div className="fc-split">
              <div className="fc-card">
                <div className="fc-eyebrow">Dataset</div>
                <h2 className="fc-section-title">Data structure</h2>
                <p className="fc-section-text">
                  Daily sales records include transactional and business attributes for each store-item pair.
                </p>
                <div className="fc-feature-list">
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span><strong>Date:</strong> daily timestamp used for time-aware feature construction.</span>
                  </div>
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span><strong>Entity keys:</strong> store_id and item_id identify each sales trajectory.</span>
                  </div>
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span><strong>Target:</strong> next-day sales prediction at store-item level.</span>
                  </div>
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span><strong>Business inputs:</strong> price and promo serve as operational signals.</span>
                  </div>
                </div>
              </div>
              <div className="fc-card">
                <div className="fc-eyebrow">Target framing</div>
                <h2 className="fc-section-title">Prediction objective</h2>
                <p className="fc-section-text">
                  The model uses only information available up to day <em>t</em> to predict demand for day <em>t + 1</em>. This makes the setup realistic and prevents hidden future leakage in features.
                </p>
                <div className="fc-grid-4" style={{ marginTop: 18 }}>
                  <div className="fc-mini-stat">
                    <strong>Horizon</strong>
                    <span>Next-day forecast</span>
                  </div>
                  <div className="fc-mini-stat">
                    <strong>Granularity</strong>
                    <span>Store × Item</span>
                  </div>
                  <div className="fc-mini-stat">
                    <strong>Split</strong>
                    <span>Chronological 80/20</span>
                  </div>
                  <div className="fc-mini-stat">
                    <strong>Rule</strong>
                    <span>No future leakage</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="fc-section" id="features">
            <div className="fc-card">
              <div className="fc-eyebrow">Feature engineering</div>
              <h2 className="fc-section-title">Temporal and business signals</h2>
              <p className="fc-section-text">
                Forecast accuracy depends heavily on the quality of time-aware features. This project combines calendar structure, historical demand memory, local smoothing, and business context.
              </p>
              <div className="fc-grid-4" style={{ marginTop: 20 }}>
                <div className="fc-sub-block">
                  <h4>Time features</h4>
                  <p>day_of_week, month, week_of_year, day_of_month, year, is_weekend</p>
                </div>
                <div className="fc-sub-block">
                  <h4>Lag features</h4>
                  <p>lag_1, lag_7, lag_14, lag_30 using past values only to preserve causal validity</p>
                </div>
                <div className="fc-sub-block">
                  <h4>Rolling features</h4>
                  <p>rolling_mean_7, rolling_mean_30, rolling_std_30 to summarize local trend and volatility</p>
                </div>
                <div className="fc-sub-block">
                  <h4>Business features</h4>
                  <p>price and promo alongside entity identifiers such as store_id and item_id</p>
                </div>
              </div>
              <div className="fc-process-grid">
                {[
                  { n: "01", title: "Sort chronologically", text: "Order each store-item series by date so that all downstream features respect temporal direction." },
                  { n: "02", title: "Create lag memory", text: "Use previous observations as structured memory of recent demand behavior at different time offsets." },
                  { n: "03", title: "Add rolling summaries", text: "Smooth local noise and capture short-term level and volatility using moving statistics." },
                  { n: "04", title: "Preserve realism", text: "Ensure every engineered feature could exist at inference time before the next day actually happens." },
                ].map(({ n, title, text }) => (
                  <div key={n} className="fc-process-step">
                    <div className="fc-step-number">{n}</div>
                    <div>
                      <h4>{title}</h4>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="fc-section" id="modeling">
            <div className="fc-split">
              <div className="fc-card">
                <div className="fc-eyebrow">Modeling strategy</div>
                <h2 className="fc-section-title">Tabular forecasting with time-aware validation</h2>
                <p className="fc-section-text">
                  The project treats forecasting as a supervised regression problem over engineered tabular features. A tree-based regressor such as Random Forest works well when lag and rolling statistics already encode temporal structure.
                </p>
                <div className="fc-feature-list">
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span>Regression model trained on tabularized time-series features.</span>
                  </div>
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span>Chronological split instead of random split to simulate real deployment conditions.</span>
                  </div>
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span>Feature construction restricted to historical windows only.</span>
                  </div>
                </div>
              </div>
              <div className="fc-card">
                <div className="fc-eyebrow">Model profile</div>
                <h2 className="fc-section-title">Operational modeling choices</h2>
                <div className="fc-grid-3" style={{ marginTop: 8 }}>
                  <div className="fc-mini-stat">
                    <strong>Problem</strong>
                    <span>Regression</span>
                  </div>
                  <div className="fc-mini-stat">
                    <strong>Baseline</strong>
                    <span>Naive recent-demand estimate</span>
                  </div>
                  <div className="fc-mini-stat">
                    <strong>Candidate</strong>
                    <span>Random Forest Regressor</span>
                  </div>
                  <div className="fc-mini-stat">
                    <strong>Validation</strong>
                    <span>Temporal holdout</span>
                  </div>
                  <div className="fc-mini-stat">
                    <strong>Serving</strong>
                    <span>Single next-day request</span>
                  </div>
                  <div className="fc-mini-stat">
                    <strong>Goal</strong>
                    <span>Stable operational accuracy</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="fc-section" id="evaluation">
            <div className="fc-card">
              <div className="fc-eyebrow">Evaluation metrics</div>
              <h2 className="fc-section-title">Forecast error from multiple angles</h2>
              <p className="fc-section-text">
                Different metrics emphasize different operational concerns. MAE captures average miss size, RMSE penalizes larger deviations more strongly, and MAPE helps explain performance in business-relative terms.
              </p>
              <div className="fc-grid-3" style={{ marginTop: 20 }}>
                <div className="fc-sub-block">
                  <h4>MAE</h4>
                  <p><strong style={{ fontSize: 28, display: "block", marginBottom: 8 }}>2.80</strong> Average absolute error in forecasted daily demand.</p>
                </div>
                <div className="fc-sub-block">
                  <h4>RMSE</h4>
                  <p><strong style={{ fontSize: 28, display: "block", marginBottom: 8 }}>3.54</strong> More sensitive to larger misses that can hurt operational planning.</p>
                </div>
                <div className="fc-sub-block">
                  <h4>MAPE</h4>
                  <p><strong style={{ fontSize: 28, display: "block", marginBottom: 8 }}>11.54%</strong> Relative error view for communicating forecast quality to business teams.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="fc-section" id="importance">
            <div className="fc-split">
              <div className="fc-card">
                <div className="fc-eyebrow">Feature importance</div>
                <h2 className="fc-section-title">What drives the forecast</h2>
                <p className="fc-section-text">
                  The model relies mostly on recent sales history. Strong lag dominance is expected in short-horizon forecasting where yesterday&apos;s and last week&apos;s demand often carry the most useful signal.
                </p>
                <div className="fc-importance-grid">
                  {IMPORTANCE_ROWS.map(({ label, pct }) => (
                    <div key={label} className="fc-importance-row">
                      <div className="fc-importance-label">{label}</div>
                      <div className="fc-bar">
                        <div className="fc-bar-fill" style={{ width: `${pct}%` }} />
                      </div>
                      <div className="fc-importance-value">{pct < 1 ? "0%" : `${pct}%`}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="fc-card">
                <div className="fc-eyebrow">Interpretation</div>
                <h2 className="fc-section-title">Reading the signal mix</h2>
                <p className="fc-section-text">
                  The feature pattern suggests demand is primarily governed by short-cycle recurrence and recent local level, with promotions providing an additional but secondary business signal.
                </p>
                <div className="fc-feature-list">
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span><strong>lag_7 dominance</strong> indicates strong weekly repetition in customer purchase behavior.</span>
                  </div>
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span><strong>lag_14</strong> reinforces that multi-week recurrence still matters for short-horizon estimation.</span>
                  </div>
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span><strong>rolling_mean_30</strong> contributes trend stabilization beyond single-day noise.</span>
                  </div>
                  <div className="fc-feature-item">
                    <span className="fc-feature-dot" />
                    <span><strong>promo effect</strong> confirms that campaign activity changes demand enough to be operationally meaningful.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="fc-section" id="visuals">
            <div className="fc-card">
              <div className="fc-eyebrow">Forecast vs actual</div>
              <h2 className="fc-section-title">Sample demand trajectory</h2>
              <p className="fc-section-text">
                This sample compares actual demand and predicted demand for a single store-item series. The goal is not perfect overlap, but stable alignment with level changes and short-term direction.
              </p>
              <div className="fc-chart-card">
                <div className="fc-chart-head">
                  <h4>Store store_39 / Item item_46</h4>
                  <div className="fc-chart-meta">
                    <span className="fc-chart-chip">Sample window</span>
                    <span className="fc-chart-chip">Actual vs predicted</span>
                  </div>
                </div>
                <div className="fc-chart-box">
                  <div className="fc-y-axis">
                    <span>40</span>
                    <span>30</span>
                    <span>20</span>
                    <span>10</span>
                    <span>0</span>
                  </div>
                  <svg className="fc-line-svg" viewBox="0 0 1000 320" preserveAspectRatio="none" aria-label="Forecast chart">
                    <polyline
                      className="fc-line-actual"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ filter: "drop-shadow(0 0 8px rgba(56, 189, 248, 0.18))" }}
                      points="90,220 160,188 230,210 300,165 370,150 440,174 510,132 580,116 650,138 720,108 790,124 860,98 930,115"
                    />
                    <polyline
                      className="fc-line-pred"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="10 7"
                      style={{ filter: "drop-shadow(0 0 8px rgba(139, 92, 246, 0.18))" }}
                      points="90,228 160,198 230,202 300,174 370,158 440,182 510,140 580,124 650,145 720,116 790,130 860,106 930,120"
                    />
                  </svg>
                  <div className="fc-x-axis">
                    <span>01-02</span>
                    <span>01-05</span>
                    <span>01-08</span>
                    <span>01-11</span>
                    <span>01-14</span>
                    <span>01-17</span>
                    <span>01-20</span>
                    <span>01-23</span>
                    <span>01-26</span>
                    <span>01-30</span>
                  </div>
                </div>
                <div className="fc-legend">
                  <div className="fc-legend-item">
                    <span className="fc-legend-line actual" />
                    <span>Actual</span>
                  </div>
                  <div className="fc-legend-item">
                    <span className="fc-legend-line pred" />
                    <span>Predicted</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="fc-section" id="architecture">
            <div className="fc-card">
              <div className="fc-eyebrow">System architecture</div>
              <h2 className="fc-section-title">How the forecasting workflow operates</h2>
              <p className="fc-section-text">
                The page presents the model as a reusable ML service: input features are prepared from recent history, transformed into the same training schema, scored by the regressor, and exposed through a simple API-facing interface.
              </p>
              <div className="fc-architecture-grid">
                <div className="fc-architecture-step">
                  <strong>1. Raw daily sales ingestion</strong>
                  <span>Collect date, store_id, item_id, sales, price, and promotion context from retail operations or batch exports.</span>
                </div>
                <div className="fc-architecture-step">
                  <strong>2. Time-aware feature generation</strong>
                  <span>Create lag and rolling features from historical windows only, preserving the realism of future unseen demand.</span>
                </div>
                <div className="fc-architecture-step">
                  <strong>3. Model scoring</strong>
                  <span>Send the engineered feature vector into the trained regressor to obtain next-day demand prediction.</span>
                </div>
                <div className="fc-architecture-step">
                  <strong>4. Operational consumption</strong>
                  <span>Expose the forecast to replenishment workflows, dashboarding, or downstream planning systems through an API layer.</span>
                </div>
              </div>
            </div>
          </section>

          <section className="fc-section" id="impact">
            <div className="fc-card">
              <div className="fc-eyebrow">Business impact</div>
              <h2 className="fc-section-title">How predictions translate into action</h2>
              <p className="fc-section-text">
                Forecasting is valuable only when it changes decisions. This project is designed as a decision-support layer for retail operations.
              </p>
              <div className="fc-impact-grid">
                <div className="fc-impact-card">
                  <h4>Replenishment</h4>
                  <p>Use expected next-day demand to tune reorder quantities and prioritize store-item pairs most likely to run low.</p>
                </div>
                <div className="fc-impact-card">
                  <h4>Promotion planning</h4>
                  <p>Estimate how promotions interact with local baseline demand to avoid under-preparation or excess stock build-up.</p>
                </div>
                <div className="fc-impact-card">
                  <h4>Operations planning</h4>
                  <p>Support labor and short-horizon logistics by anticipating likely traffic and product movement at store level.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="fc-section" id="forecast-tool">
            <div className="fc-live-panel">
              <div className="fc-eyebrow">Live forecast tool</div>
              <h2 className="fc-section-title">Generate a next-day demand prediction</h2>
              <p className="fc-section-text">
                Enter store-item identifiers, recent demand history, and business context to simulate a production-style forecast request.
              </p>
              <div className="fc-live-grid">
                <div>
                  <div className="fc-form-grid">
                    <div className="fc-field">
                      <label htmlFor="storeId">Store ID</label>
                      <input
                        id="storeId"
                        className="fc-input"
                        type="text"
                        value={storeId}
                        onChange={(e) => setStoreId(e.target.value)}
                      />
                    </div>
                    <div className="fc-field">
                      <label htmlFor="itemId">Item ID</label>
                      <input
                        id="itemId"
                        className="fc-input"
                        type="text"
                        value={itemId}
                        onChange={(e) => setItemId(e.target.value)}
                      />
                    </div>
                    <div className="fc-field fc-field-full">
                      <label htmlFor="salesHistory">Recent sales history (oldest → newest)</label>
                      <textarea
                        id="salesHistory"
                        className="fc-input"
                        value={salesHistory}
                        onChange={(e) => setSalesHistory(e.target.value)}
                      />
                    </div>
                    <div className="fc-field">
                      <label htmlFor="price">Price</label>
                      <input
                        id="price"
                        className="fc-input"
                        type="number"
                        step="0.1"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                      />
                    </div>
                    <div className="fc-field">
                      <label htmlFor="promo">Promo (0 or 1)</label>
                      <select
                        id="promo"
                        className="fc-select"
                        value={promo}
                        onChange={(e) => setPromo(e.target.value)}
                      >
                        <option value="0">0</option>
                        <option value="1">1</option>
                      </select>
                    </div>
                    <div className="fc-field">
                      <label htmlFor="date">Date (optional)</label>
                      <input
                        id="date"
                        className="fc-input"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </div>
                    <div className="fc-field">
                      <label htmlFor="channel">Prediction mode</label>
                      <select
                        id="channel"
                        className="fc-select"
                        value={channel}
                        onChange={(e) => setChannel(e.target.value)}
                      >
                        <option>Single next-day forecast</option>
                        <option>Scenario check</option>
                        <option>Promotion sensitivity</option>
                      </select>
                    </div>
                    <div className="fc-field fc-field-full">
                      <button type="button" className="fc-btn fc-btn-primary" onClick={handleForecast}>
                        Get next-day forecast
                      </button>
                    </div>
                  </div>
                </div>
                <aside className="fc-result-panel">
                  <h4>Forecast result</h4>
                  <p className="fc-section-text" style={{ fontSize: 15, maxWidth: "none" }}>
                    A production API would return a predicted next-day demand estimate together with contextual metadata for downstream use.
                  </p>
                  <div className={`fc-forecast-badge fc-forecast-${forecastScenario}`}>
                    {forecastScenario === "high"
                      ? "Forecast: High-demand scenario"
                      : forecastScenario === "low"
                        ? "Forecast: Low-demand scenario"
                        : "Forecast: Medium-demand scenario"}
                  </div>
                  <div className="fc-result-kpis">
                    <div className="fc-result-kpi">
                      <strong>Predicted next-day demand</strong>
                      <span style={{ fontSize: 24, color: "#fff", display: "block", marginTop: 6 }}>{forecastValue} units</span>
                    </div>
                    <div className="fc-result-kpi">
                      <strong>Key drivers</strong>
                      <span>{forecastKeyDrivers || "—"}</span>
                    </div>
                    <div className="fc-result-kpi">
                      <strong>Operational interpretation</strong>
                      <span>{forecastInterpretation || "—"}</span>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
