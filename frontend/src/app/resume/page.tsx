import Link from "next/link";
import { SectionHeader } from "@/components/section-header";

export default function ResumePage() {
  return (
    <div className="flex w-full flex-col gap-8">
      <SectionHeader
        eyebrow="Resume"
        title="Resume & contact"
        description="Overview of experience, with direct links to GitHub, LinkedIn, and email."
      />

      <div className="space-y-6 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-50 sm:text-base">Download resume</h3>
          <p className="text-xs text-slate-300 sm:text-sm">
            A detailed resume including experience, projects, and technical skills.
          </p>
          <Link
            href="/resume.pdf"
            className="inline-flex w-max items-center justify-center rounded-full bg-indigo-500 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-400"
          >
            Download Resume (PDF)
          </Link>
          <p className="text-[11px] text-slate-500">
            Placeholder link – attach an actual <code>resume.pdf</code> in the public folder later.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-50 sm:text-base">Contact</h3>
          <div className="space-y-1 text-xs text-slate-300 sm:text-sm">
            <p>
              <span className="font-medium text-slate-100">Email: </span>
              <Link href="mailto:your.email@example.com" className="text-indigo-300 underline">
                your.email@example.com
              </Link>
            </p>
            <p>
              <span className="font-medium text-slate-100">GitHub: </span>
              <Link href="https://github.com/your-handle" className="text-indigo-300 underline">
                github.com/your-handle
              </Link>
            </p>
            <p>
              <span className="font-medium text-slate-100">LinkedIn: </span>
              <Link
                href="https://www.linkedin.com/in/your-handle"
                className="text-indigo-300 underline"
              >
                linkedin.com/in/your-handle
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

