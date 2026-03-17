import { DemoCard } from "@/components/demo-card";
import { InfoPanel } from "@/components/info-panel";
import { SectionHeader } from "@/components/section-header";

export default function AiNlpPage() {
  return (
    <div className="flex w-full flex-col gap-8">
      <SectionHeader
        eyebrow="NLP"
        title="AI / NLP tooling"
        description="Language understanding, generation, and retrieval capabilities built on classical NLP and modern LLMs."
      />

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.4fr)]">
        <InfoPanel title="NLP overview">
          <p>
            This portfolio includes components for text classification, entity extraction,
            summarization, translation, and question answering. The goal is to provide reusable
            building blocks for both classical NLP pipelines and LLM-augmented workflows.
          </p>
        </InfoPanel>

        <InfoPanel title="Core capabilities">
          <ul className="list-disc space-y-1 pl-4">
            <li>Supervised and zero-shot text classification</li>
            <li>Named Entity Recognition over domain-specific vocabularies</li>
            <li>Abstractive and extractive summarization</li>
            <li>Multilingual translation workflows</li>
            <li>LLM-based question answering over documents</li>
          </ul>
        </InfoPanel>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <DemoCard
          title="Text classification"
          description="Future interactive widget for labeling customer feedback, tickets, and logs."
        />
        <DemoCard
          title="Named Entity Recognition"
          description="Planned demo for highlighting entities such as people, organizations, and products."
        />
        <DemoCard
          title="Summarization"
          description="Placeholder for summarizing long documents into concise, actionable briefs."
        />
        <DemoCard
          title="Translation"
          description="UI for experimenting with multilingual translation pipelines."
        />
        <DemoCard
          title="Question Answering"
          description="Future demo for answering natural-language questions over structured and unstructured data."
        />
      </div>
    </div>
  );
}

