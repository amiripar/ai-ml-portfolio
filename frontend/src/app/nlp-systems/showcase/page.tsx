"use client";

import Link from "next/link";

const TASKS = [
  { id: "classification", label: "Text Classification", icon: "TC" },
  { id: "ner", label: "Named Entity Recognition", icon: "NE" },
  { id: "summarization", label: "Summarization", icon: "SM" },
  { id: "translation", label: "Translation", icon: "TR" },
  { id: "qa", label: "Question Answering", icon: "QA" },
] as const;

export default function NLPShowcasePage() {

  return (
    <>
      {/* Hero */}
      <section className="nlp-hero">
        <div className="home-container hero-wrap">
          <div className="hero-card">
            <div className="hero-card-inner">
              <div className="eyebrow">NLP Showcase</div>
              <h1 className="section-title" style={{ marginBottom: 18, maxWidth: 760 }}>
                One interface for text classification, NER, summarization, translation, and question answering.
              </h1>
              <p className="section-text" style={{ marginBottom: 28, maxWidth: 760, fontSize: 18 }}>
                This page is designed as a practical NLP workspace. Instead of a static description, it presents a task-oriented surface where multiple language capabilities can be explored through a consistent interaction model.
              </p>

              <div className="hero-actions">
                <Link href="#workspace" className="btn btn-primary">
                  Open Workspace
                </Link>
                <Link href="#tasks" className="btn btn-secondary">
                  Browse Tasks
                </Link>
                <Link href="#details" className="btn btn-secondary">
                  View Model Notes
                </Link>
              </div>

              <div className="hero-metrics">
                <div className="metric">
                  <strong>5</strong>
                  <span>Core NLP tasks in one workspace</span>
                </div>
                <div className="metric">
                  <strong>1 UI</strong>
                  <span>Consistent surface across workflows</span>
                </div>
                <div className="metric">
                  <strong>API</strong>
                  <span>Inference connected through backend services</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-side">
            <div className="mini-panel">
              <h4>What this page is for</h4>
              <p>
                A unified interface for interacting with multiple NLP capabilities without switching between disconnected demos.
              </p>
              <div className="mini-stack">
                <span className="chip">Classification</span>
                <span className="chip">NER</span>
                <span className="chip">Summarization</span>
                <span className="chip">Translation</span>
                <span className="chip">QA</span>
              </div>
            </div>
            <div className="mini-panel">
              <h4>Design goal</h4>
              <p>
                The showcase should feel like a real product workspace, not a collection of raw inputs and buttons.
              </p>
            </div>
            <div className="mini-panel">
              <h4>System thinking</h4>
              <p>
                Tasks share a common frontend pattern while inference remains powered by backend model services and server-side configuration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Task selection */}
      <section className="nlp-section" id="tasks">
        <div className="home-container">
          <div className="eyebrow">Task selection</div>
          <h2 className="section-title">NLP capabilities available in the showcase</h2>
          <p className="section-text">
            Each task is presented as part of the same product surface, making it easier to compare workflows and maintain a consistent user experience across the NLP stack.
          </p>

          <div className="nlp-grid-5">
            <article className="card">
              <div className="card-icon">TC</div>
              <h3>Text Classification</h3>
              <p>
                Assign a category or label to a piece of text using a consistent, backend-powered inference workflow.
              </p>
            </article>
            <article className="card">
              <div className="card-icon">NE</div>
              <h3>Named Entity Recognition</h3>
              <p>
                Identify entities such as people, organizations, locations, and structured mentions inside the input text.
              </p>
            </article>
            <article className="card">
              <div className="card-icon">SM</div>
              <h3>Summarization</h3>
              <p>
                Compress longer passages into concise summaries while preserving the key ideas and topical structure.
              </p>
            </article>
            <article className="card">
              <div className="card-icon">TR</div>
              <h3>Translation</h3>
              <p>
                Translate text across languages through the same workspace pattern used by the other NLP tasks.
              </p>
            </article>
            <article className="card">
              <div className="card-icon">QA</div>
              <h3>Question Answering</h3>
              <p>
                Provide answers to user questions over supplied text input using a shared, task-oriented interface.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Workspace */}
      <section className="nlp-section" id="workspace">
        <div className="home-container workspace-wrap">
          <div className="ml-panel">
            <div className="eyebrow">Task control</div>
            <h2 className="section-title" style={{ fontSize: "clamp(28px, 3.8vw, 42px)" }}>
              Select a task and open the workspace
            </h2>
            <p className="section-text" style={{ maxWidth: "none" }}>
              The page uses one task picker to switch between NLP workflows. This keeps the interaction model simple while still exposing multiple language capabilities.
            </p>

            <div className="task-pills">
              {TASKS.map((task) => (
                <Link
                  key={task.id}
                  href={`/nlp-systems/workspace/${task.id}`}
                  className="task-pill"
                  style={{ textDecoration: "none" }}
                >
                  {task.label}
                </Link>
              ))}
            </div>

            <div className="info-grid">
              <div className="info-box">
                <h4>Active task</h4>
                <p>
                  Text Classification is selected by default, matching the screenshots you shared.
                </p>
              </div>
              <div className="info-box">
                <h4>Interaction pattern</h4>
                <p>
                  Choose a task, enter text, optionally provide labels or task-specific input, then submit for inference.
                </p>
              </div>
              <div className="info-box">
                <h4>Why this matters</h4>
                <p>
                  It turns a plain demo into a reusable NLP product surface with consistent visual hierarchy and workflow structure.
                </p>
              </div>
            </div>
          </div>

          <div className="ml-panel">
            <div className="workspace-card">
              <div className="workspace-header">
                <h3>Active task workspace</h3>
                <span className="nlp-status">Ready for inference</span>
              </div>
              <p className="section-text" style={{ marginBottom: 18, maxWidth: "none" }}>
                Click one of the tasks on the left to open the workspace and run inference (classification, NER, summarization, translation, or question answering).
              </p>
              <div className="workspace-actions">
                <Link href="/nlp-systems/workspace/classification" className="btn btn-primary">
                  Open Text Classification →
                </Link>
                <Link href="/nlp-systems/workspace/ner" className="btn btn-secondary">
                  Open NER →
                </Link>
                <Link href="/nlp-systems/workspace/summarization" className="btn btn-secondary">
                  Open Summarization →
                </Link>
                <Link href="/nlp-systems/workspace/translation" className="btn btn-secondary">
                  Open Translation →
                </Link>
                <Link href="/nlp-systems/workspace/qa" className="btn btn-secondary">
                  Open Question Answering →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="nlp-section" id="details">
        <div className="home-container nlp-grid-2">
          <div className="ml-panel">
            <div className="eyebrow">Task explanation</div>
            <h2 className="section-title" style={{ fontSize: "clamp(28px, 3.8vw, 40px)" }}>
              Text Classification
            </h2>
            <p className="section-text" style={{ maxWidth: "none" }}>
              Provide a text and optional labels. The model assigns a category or label to the text through the shared inference pipeline exposed by the backend.
            </p>
            <div className="tag-row">
              <span className="tag">Single interface</span>
              <span className="tag">Optional labels</span>
              <span className="tag">Backend inference</span>
            </div>
          </div>
          <div className="ml-panel">
            <div className="eyebrow">Model info</div>
            <h2 className="section-title" style={{ fontSize: "clamp(28px, 3.8vw, 40px)" }}>
              How inference is wired
            </h2>
            <p className="section-text" style={{ maxWidth: "none" }}>
              Inference is powered by a language model through the backend. API key management and model configuration remain server-side, keeping sensitive integration details outside the browser.
            </p>
            <div className="tag-row">
              <span className="tag">Server-side config</span>
              <span className="tag">Shared backend route</span>
              <span className="tag">Reusable NLP service</span>
            </div>
          </div>
        </div>
      </section>

      {/* Design principles */}
      <section className="nlp-section">
        <div className="home-container">
          <div className="eyebrow">Design principles</div>
          <h2 className="section-title">What makes this showcase stronger than a raw demo</h2>
          <p className="section-text">
            The objective is not just to expose NLP tasks, but to organize them in a way that feels coherent, scalable, and ready to evolve into a larger AI product surface.
          </p>

          <div className="overview-row">
            <div className="overview-box">
              <strong>Unified task model</strong>
              <span>
                Multiple NLP capabilities are organized through one visual interaction pattern instead of isolated mini-pages.
              </span>
            </div>
            <div className="overview-box">
              <strong>Clear workspace hierarchy</strong>
              <span>
                Task selector, input area, explanation, and model notes are visually separated for readability and flow.
              </span>
            </div>
            <div className="overview-box">
              <strong>Backend-aligned UI</strong>
              <span>
                The interface is designed with the assumption that inference, secrets, and model switching remain controlled server-side.
              </span>
            </div>
          </div>

          <div className="badge-grid">
            <span className="badge">Task switching</span>
            <span className="badge">Consistent UX</span>
            <span className="badge">Typed interfaces</span>
            <span className="badge">Backend inference</span>
            <span className="badge">Reusable NLP services</span>
            <span className="badge">Scalable showcase design</span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="nlp-section">
        <div className="home-container">
          <div className="final-cta">
            <div className="eyebrow">Continue through the portfolio</div>
            <h2 className="section-title" style={{ fontSize: "clamp(30px, 4vw, 48px)" }}>
              Move from NLP workflows into ML systems, RAG, and broader AI products.
            </h2>
            <p className="section-text">
              This showcase demonstrates the NLP side of the portfolio through a task-oriented workspace. Continue to ML systems, open the RAG assistant, or browse projects to see the rest of the AI system landscape.
            </p>
            <div className="final-cta-actions">
              <Link href="/ml-systems" className="btn btn-primary">
                Explore ML Systems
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
