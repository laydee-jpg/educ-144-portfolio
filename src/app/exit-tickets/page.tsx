import type { Metadata } from "next";
import { entries } from "@/content/entries";
import { exitTickets, featuredHaiku, type Decision } from "@/content/tasks";
import { EntrySection, PageHeader } from "@/components/entry";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Exit Tickets" };

const decisionStyle: Record<Decision["decision"], string> = {
  "Move on": "bg-success/10 text-success",
  Regroup: "bg-info/10 text-info",
  Reteach: "bg-error/10 text-error",
  "Additional practice": "bg-warning/10 text-warning",
};

export default function ExitTicketsPage() {
  const list = entries.filter((e) => e.section === "exit-tickets");
  return (
    <div>
      <PageHeader eyebrow="E · Exit Tickets" title="Exit Tickets">
        Short, UNGRADED checks at the end of a lesson. Each targets one outcome and states what I would do with the
        results: move on, regroup, reteach or give additional practice. The decisions are planned; these tickets have
        not yet been used with learners.
      </PageHeader>

      <section aria-labelledby="featured" className="fade-in mb-10 rounded-3xl bg-gradient-to-br from-plum to-accent p-8 text-white shadow-lg sm:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/80" id="featured">Featured · my favourite exit ticket</p>
        <blockquote className="mt-4 font-serif text-3xl italic leading-snug sm:text-4xl">
          {featuredHaiku.lines.map((l) => <span key={l} className="block">{l}</span>)}
        </blockquote>
        <p className="mt-5 max-w-2xl text-white/90">{featuredHaiku.note}</p>
      </section>

      <div className="space-y-10">
        {list.map((e) => {
          const t = exitTickets.find((x) => x.id === e.id)!;
          return (
            <EntrySection key={e.id} entry={e}>
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-dashed border-plum/40 bg-white p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">The ticket · {t.time}</p>
                  <p className="mt-1 text-sm text-ink-muted">{t.lesson}</p>
                  <ul className="mt-3 space-y-1">{t.prompt.map((p) => <li key={p}>{p}</li>)}</ul>
                  {t.model && (
                    <div className="mt-4">
                      <p className="text-sm font-semibold text-plum">Teacher&apos;s model</p>
                      <blockquote className="mt-1 border-l-4 border-accent pl-3 font-serif italic">
                        {t.model.map((l) => <span key={l} className="block">{l}</span>)}
                      </blockquote>
                    </div>
                  )}
                  <p className="mt-4 text-sm"><span className="font-semibold">Quick check (not scored):</span> {t.check.map((c) => `✓ ${c}`).join(" · ")}</p>
                </div>
                <div>
                  <p className="font-semibold text-plum">How I would use the results</p>
                  <ul className="mt-2 space-y-3">
                    {t.decisions.map((d) => (
                      <li key={d.evidence} className="rounded-xl border border-base-300 bg-white p-3">
                        <p className="text-sm">If <span className="font-semibold">{d.evidence}</span></p>
                        <p className="mt-1"><span className={cn("mr-2 rounded-full px-2 py-0.5 text-xs font-bold", decisionStyle[d.decision])}>{d.decision}</span>{d.next}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </EntrySection>
          );
        })}
      </div>
    </div>
  );
}
