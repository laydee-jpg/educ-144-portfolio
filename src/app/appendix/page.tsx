import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Map as MapIcon } from "lucide-react";
import { entries, entryHref } from "@/content/entries";
import { objectives } from "@/content/plan";
import { PageHeader } from "@/components/entry";
import { Note } from "@/components/page-parts";
import { ObjectiveChip, RouteChip } from "@/components/chips";
import type { Entry } from "@/lib/types";
import { asset } from "@/lib/utils";

export const metadata: Metadata = { title: "Appendix" };

const sections: { key: Entry["section"]; label: string; letter: string }[] = [
  { key: "quizzes", label: "Quizzes", letter: "C" },
  { key: "assignments", label: "Assignments and Exercises", letter: "D" },
  { key: "exit-tickets", label: "Exit Tickets", letter: "E" },
  { key: "performance-task", label: "Performance Tasks", letter: "F" },
  { key: "tos", label: "Table of Specifications", letter: "G" },
  { key: "mock-exam", label: "Mock Exam", letter: "H" },
];

export default function AppendixPage() {
  return (
    <div>
      <PageHeader eyebrow="I · Appendix" title="Appendix of Complete Outputs">
        Every assessment output, labelled with the same ID used in the TAP and on its entry page. The complete output
        is on the entry page; where an original file exists, it is linked here too.
      </PageHeader>

      {/* Jump list */}
      <nav aria-label="Appendix sections" className="no-print mb-12">
        <ul className="flex flex-wrap gap-2">
          {sections.map((s) => {
            const n = entries.filter((e) => e.section === s.key).length;
            return (
              <li key={s.key}>
                <a href={`#sec-${s.key}`} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-line bg-white px-3 text-sm font-medium text-plum transition-colors hover:border-accent/50 hover:bg-lavender-soft">
                  <span className="font-mono text-xs text-accent">{s.letter}</span>
                  {s.label}
                  <span className="num rounded bg-paper px-1.5 font-mono text-xs text-ink-muted">{n}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="space-y-14">
        {sections.map((s) => {
          const list = entries.filter((e) => e.section === s.key);
          if (!list.length) return null;
          return (
            <section key={s.key} id={`sec-${s.key}`} aria-labelledby={`sec-${s.key}-h`} className="scroll-mt-28">
              <div className="mb-5 flex items-baseline gap-3 border-b border-line pb-3">
                <span className="font-mono text-sm text-accent">{s.letter}</span>
                <h2 id={`sec-${s.key}-h`} className="text-[1.75rem]">{s.label}</h2>
              </div>
              <ul className="grid gap-4 md:grid-cols-2">
                {list.map((e) => {
                  const outcomes = e.objectiveIds.map((id) => objectives.find((o) => o.id === id)!);
                  return (
                    <li key={e.id} id={`A-${e.id}`} className="scroll-mt-28 rounded-xl">
                      <article aria-labelledby={`A-${e.id}-t`} className="flex h-full flex-col rounded-xl border border-line bg-white shadow-soft transition-shadow hover:shadow-lift">
                        <div className="flex items-start gap-4 p-5">
                          <div aria-hidden className="relative grid h-14 w-11 shrink-0 place-items-center rounded-md border border-line bg-paper">
                            <FileText className="h-5 w-5 text-accent" />
                            <span className="absolute right-0 top-0 h-3 w-3 rounded-bl-md border-b border-l border-line bg-white" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-plum px-2 py-0.5 text-sm font-semibold text-white">A-{e.id}</span>
                              <RouteChip route={e.component} short />
                              {e.status === "draft" && <span className="text-xs font-semibold text-warning">New draft</span>}
                            </div>
                            <h3 id={`A-${e.id}-t`} className="mt-2 text-[1.25rem] leading-snug">{e.title}</h3>
                          </div>
                        </div>
                        <div className="flex-1 border-t border-line px-5 py-4">
                          <p className="eyebrow mb-2 text-ink-muted">TAP entry and learning outcome</p>
                          <ul className="space-y-1.5">
                            {outcomes.map((o) => (
                              <li key={o.id} className="flex items-start gap-2 text-[0.9375rem] leading-snug">
                                <ObjectiveChip id={o.id} />
                                <span className="pt-0.5">{o.outcome}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="no-print flex flex-wrap gap-1 border-t border-line bg-paper/60 px-3 py-2.5">
                          <Link href={entryHref(e.id)} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-accent hover:bg-lavender-soft hover:text-plum">
                            Open full entry <ArrowRight aria-hidden className="h-4 w-4" />
                            <span className="sr-only">: {e.id}</span>
                          </Link>
                          <Link href={`/tap#row-${e.objectiveIds[0]}`} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-plum hover:bg-lavender-soft">
                            <MapIcon aria-hidden className="h-4 w-4" /> TAP row {e.objectiveIds[0]}
                          </Link>
                          {e.pdf && (
                            <a href={asset(e.pdf)} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-plum hover:bg-lavender-soft">
                              Original PDF <ArrowUpRight aria-hidden className="h-4 w-4" />
                              <span className="sr-only">for {e.id} (opens in a new tab)</span>
                            </a>
                          )}
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <Note className="mt-12 max-w-prose">
        Original PDFs are the files as first submitted. Approved corrections (mock exam items 9 and 38, Online Quiz item 1,
        Quiz Sheet item 7) appear on the entry pages and are not yet in these PDFs.
      </Note>
    </div>
  );
}
