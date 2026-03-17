import { CTAButton } from "./cta-button";
import { SkillBadge } from "./skill-badge";

export function HeroSection() {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-400">
          AI Engineering Portfolio
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          Designing, building, and shipping{" "}
          <span className="text-indigo-400">Machine Learning</span> and{" "}
          <span className="text-indigo-400">AI systems</span>.
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
          This portfolio highlights production-ready ML systems, NLP tools, and a Retrieval-Augmented
          Generation (RAG) demo designed for real-world data products and decision support.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <SkillBadge label="Machine Learning Systems" />
        <SkillBadge label="NLP & LLMs" />
        <SkillBadge label="RAG Pipelines" />
        <SkillBadge label="MLOps" />
        <SkillBadge label="Data Products" />
      </div>

      <div className="flex flex-wrap gap-3">
        <CTAButton href="/projects" variant="primary">
          View Projects
        </CTAButton>
        <CTAButton href="/rag-demo" variant="secondary">
          Explore RAG Demo
        </CTAButton>
      </div>
    </section>
  );
}

