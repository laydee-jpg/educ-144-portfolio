import type { Metadata } from "next";
import { Bot, Check, PenLine, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/entry";
import { aiUse } from "@/content/ai-use";

export const metadata: Metadata = { title: "AI Use Note" };

function Block({ icon: Icon, title, children }: { icon: typeof Bot; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-8 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8">
      <h2 className="flex items-start gap-2.5 text-[1.375rem] leading-snug">
        <Icon aria-hidden className="mt-1 h-5 w-5 shrink-0 text-accent" />
        {title}
      </h2>
      <div className="max-w-prose">{children}</div>
    </section>
  );
}

export default function AiUsePage() {
  return (
    <div>
      <PageHeader eyebrow="J · AI Use Note" title="AI Use Note">
        This note discloses how AI was used in preparing this portfolio, at the level the course requires.
      </PageHeader>

      {/* Level declaration */}
      <section aria-labelledby="level-h" className="mb-10 grid gap-6 rounded-2xl border border-line bg-white p-6 shadow-soft sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:p-8">
        <div className="flex h-28 w-28 flex-col items-center justify-center rounded-2xl bg-plum text-white">
          <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/80">AI Use</span>
          <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/80">Level</span>
          <span className="num font-serif text-[3rem] leading-none">{aiUse.level}</span>
        </div>
        <div>
          <h2 id="level-h" className="text-[1.75rem]">AI Use Level {aiUse.level}</h2>
          <p className="mt-2 text-ink-muted">
            Course requirement: &ldquo;{aiUse.requirement}&rdquo; <span className="text-sm">({aiUse.requirementSource})</span>
          </p>
          {aiUse.officialDefinition ? (
            <figure className="mt-4 border-l-[3px] border-accent pl-4">
              <figcaption className="text-sm font-semibold text-plum">{aiUse.officialTitle}</figcaption>
              <blockquote className="mt-1 font-serif text-lg leading-relaxed text-plum">{aiUse.officialDefinition}</blockquote>
            </figure>
          ) : (
            <p className="mt-4 rounded-lg border-2 border-dashed border-warning/60 bg-warning/[0.05] px-4 py-3 text-[0.9375rem]">
              <span className="font-semibold text-warning">To add: </span>
              the official definition of Level {aiUse.level} from the EDUC 144 course instructions. It is not in the
              course files provided for this portfolio, so it has not been written here.
            </p>
          )}
        </div>
      </section>

      {!aiUse.confirmed && (
        <p role="note" className="mb-6 max-w-prose rounded-lg border-l-[3px] border-warning bg-warning/[0.06] px-4 py-3 text-[0.9375rem]">
          <span className="font-semibold text-warning">Draft for the author to confirm. </span>
          The statement below was drafted from this portfolio&apos;s project records. Every line still needs the
          author&apos;s review before submission.
        </p>
      )}

      <div className="rounded-2xl border border-line bg-white px-6 sm:px-8">
        <Block icon={Bot} title="Tool used">
          <p className="text-lg">{aiUse.tool}</p>
        </Block>
        <Block icon={PenLine} title="Where AI assisted">
          <ul className="space-y-3">
            {aiUse.assisted.map((a) => (
              <li key={a} className="flex gap-3 leading-relaxed"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{a}</li>
            ))}
          </ul>
        </Block>
        <Block icon={Check} title="My own work">
          <ul className="space-y-3">
            {aiUse.mine.map((a) => (
              <li key={a} className="flex gap-3 leading-relaxed"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plum" />{a}</li>
            ))}
          </ul>
        </Block>
        <Block icon={ShieldCheck} title="How I checked it">
          <p className="font-serif text-[1.125rem] leading-[1.7]">{aiUse.verification}</p>
        </Block>
      </div>
    </div>
  );
}
