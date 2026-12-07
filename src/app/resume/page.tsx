import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Resume",
  description: "Aarushi Krishna's resume.",
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-20 pt-14 md:px-8 md:pt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Resume</h1>
        <div className="flex flex-wrap gap-3">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-md border border-ink px-4 py-2.5 font-bold hover:border-accent hover:text-accent"
          >
            <ExternalLink className="h-4 w-4" aria-hidden /> Open PDF
          </a>
          <a
            href="/resume.pdf"
            download="Aarushi-Krishna-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 font-bold text-on-accent hover:bg-accent-hover"
          >
            <Download className="h-4 w-4" aria-hidden /> Download
          </a>
        </div>
      </div>
      <iframe
        src="/resume.pdf#view=FitH"
        title="Aarushi Krishna's resume"
        className="mt-8 hidden h-[85vh] w-full rounded-lg border border-line md:block"
      />
      <p className="mt-8 text-soft md:hidden">
        Phones don&apos;t show PDFs well inside a page, so use the buttons above to open or
        save it.
      </p>
    </div>
  );
}
