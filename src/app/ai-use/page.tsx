import type { Metadata } from "next";
import { PageHeader } from "@/components/entry";

export const metadata: Metadata = { title: "AI Use Note" };

// The official Level 2 disclosure wording has not been provided yet. Replace the marked block below with the
// course's exact wording and the author's own confirmed statement of how AI was used.

export default function AiUsePage() {
  return (
    <div>
      <PageHeader eyebrow="J · AI Use Note" title="AI Use Note · Level 2" />
      <section className="max-w-3xl rounded-3xl border-2 border-dashed border-warning bg-warning/5 p-6 sm:p-8" aria-labelledby="pending">
        <p id="pending" className="text-sm font-bold uppercase tracking-wider text-warning">Placeholder · awaiting official wording</p>
        <p className="mt-3 text-lg">
          This page will carry the course&apos;s official AI Use Level 2 disclosure and my own statement of how AI tools
          were used in preparing this portfolio.
        </p>
        <p className="mt-3 text-ink-muted">
          To finish it, the author needs to add: (1) the exact Level 2 wording from the EDUC 144 course instructions, and
          (2) a confirmed description of where AI assisted (for example, drafting, checking alignment, or building this
          website) and what the author reviewed and decided personally.
        </p>
      </section>
    </div>
  );
}
