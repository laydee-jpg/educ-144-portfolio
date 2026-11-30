import type { Metadata } from "next";
import { Check } from "lucide-react";
import { entries } from "@/content/entries";
import { exitTickets, featuredHaiku } from "@/content/tasks";
import { EntrySection, PageHeader } from "@/components/entry";
import { EntryIndex } from "@/components/page-parts";
import { DecisionBadge, decisionMeta, type DecisionKind } from "@/components/chips";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Exit Tickets" };

const decisionOrder: DecisionKind[] = ["Move on", "Regroup", "Additional practice", "Reteach"];

export default function ExitTicketsPage() {
  const list = entries.filter((e) => e.section === "exit-tickets");
  return (
    <div>
      <PageHeader eyebrow="E · Exit Tickets" title="Exit Tickets">
        Short, UNGRADED checks at the end of a lesson. Each targets one outcome and states what I would do with the
        results: move on, regroup, reteach or give additional practice. The decisions are planned; these tickets have
        not yet been used with learners.
      </PageHeader>

      {/* Featured haiku */}
      <section aria-labelledby="featured" className="fade-in relative mb-14 overflow-hidden rounded-2xl border border-line bg-white px-6 py-10 shadow-soft sm:px-12 sm:py-14">
        <span aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lavender/70" />
        <span aria-hidden className="absolute -right-4 top-24 h-24 w-24 rounded-full border border-accent/20" />
        <div className="relative grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-end">
          <div>
            <p className="eyebrow" id="featured">Featured · my favourite exit ticket</p>
            <blockquote className="mt-6 border-l-[3px] border-accent pl-6 font-serif text-[2rem] italic leading-[1.3] text-plum sm:text-[2.5rem]">
              {featuredHaiku.lines.map((l) => <span key={l} className="block">{l}</span>)}
            </blockquote>
          </div>
          <p className="max-w-sm text-[1.0625rem] leading-relaxed text-ink-muted">{featuredHaiku.note}</p>
        </div>
      </section>

      {/* Decision system legend */}
      <section aria-labelledby="decisions-h" className="mb-14">
        <p className="eyebrow">From evidence to decision</p>
        <h2 id="decisions-h" className="mt-3 text-[2rem]">Four planned instructional decisions</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {decisionOrder.map((d) => (
            <li key={d} className="relative overflow-hidden rounded-xl border border-line bg-white p-4 pl-5">
              <span aria-hidden className={cn("absolute inset-y-0 left-0 w-1", decisionMeta[d].bar)} />
              <DecisionBadge decision={d} />
              <p className="mt-2.5 text-[0.9375rem] leading-snug text-ink-muted">{decisionMeta[d].meaning}</p>
            </li>
          ))}
        </ul>
      </section>

      <EntryIndex entries={list} />

      <div className="space-y-12">
        {list.map((e) => {
          const t = exitTickets.find((x) => x.id === e.id)!;
          return (
            <EntrySection key={e.id} entry={e}>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                {/* The ticket, styled as a slip */}
                <div className="relative rounded-xl border-2 border-dashed border-plum/25 bg-paper p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="eyebrow">The ticket</p>
                    <p className="font-mono text-xs text-ink-muted">{t.time}</p>
                  </div>
                  <p className="mt-1.5 text-sm text-ink-muted">{t.lesson}</p>
                  <ul className="mt-4 space-y-1.5 font-serif text-[1.0625rem] leading-relaxed">
                    {t.prompt.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  {t.model && (
                    <div className="mt-5">
                      <p className="text-sm font-semibold text-plum">Teacher&apos;s model</p>
                      <blockquote className="mt-1.5 border-l-[3px] border-accent pl-4 font-serif text-lg italic text-plum">
                        {t.model.map((l) => <span key={l} className="block">{l}</span>)}
                      </blockquote>
                    </div>
                  )}
                  <div className="mt-5 border-t border-dashed border-plum/20 pt-4">
                    <p className="text-sm font-semibold text-ink">Quick check (not scored)</p>
                    <ul className="mt-2 space-y-1">
                      {t.check.map((c) => (
                        <li key={c} className="flex items-start gap-2 text-[0.9375rem]">
                          <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* How the results are used */}
                <div>
                  <h3 className="text-[1.375rem]">How I would use the results</h3>
                  <ol className="mt-4 space-y-3">
                    {t.decisions.map((d) => {
                      const m = decisionMeta[d.decision];
                      return (
                        <li key={d.evidence} className="relative overflow-hidden rounded-xl border border-line bg-white p-4 pl-5">
                          <span aria-hidden className={cn("absolute inset-y-0 left-0 w-1", m.bar)} />
                          <p className="text-[0.9375rem] text-ink-muted">
                            <span className="font-mono text-xs font-semibold uppercase tracking-wider">If</span>{" "}
                            <span className="font-semibold text-ink">{d.evidence}</span>
                          </p>
                          <div className="mt-2.5 flex flex-wrap items-start gap-x-3 gap-y-2">
                            <DecisionBadge decision={d.decision} />
                            <p className="min-w-0 flex-1 basis-56 text-[0.9375rem] leading-relaxed">{d.next}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            </EntrySection>
          );
        })}
      </div>
    </div>
  );
}
