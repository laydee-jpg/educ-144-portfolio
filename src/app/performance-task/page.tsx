import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { entries } from "@/content/entries";
import { performanceTasks } from "@/content/tasks";
import { EntrySection, PageHeader } from "@/components/entry";
import { EntryIndex } from "@/components/page-parts";

export const metadata: Metadata = { title: "Performance Tasks" };

const levelHeads = ["4 – Exemplary", "3 – Proficient", "2 – Developing", "1 – Beginning"];

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[1.5rem]">{children}</h3>;
}

export default function PerformanceTaskPage() {
  const list = entries.filter((e) => e.section === "performance-task");
  return (
    <div>
      <PageHeader eyebrow="F · Performance-Based Assessment" title="Performance Tasks">
        Performance tasks carry the largest weight in Science (PT 50%). Assignment 2 routes O4 and O7 here under Rule 2,
        because only doing the task shows that learners can do it. Each task has a real purpose, an audience, a product,
        and a weighted analytic rubric with single-trait criteria.
      </PageHeader>
      <EntryIndex entries={list} />
      <div className="space-y-12">
        {list.map((e) => {
          const t = performanceTasks.find((p) => p.id === e.id)!;
          return (
            <EntrySection key={e.id} entry={e}>
              {/* Task overview */}
              <dl className="grid overflow-hidden rounded-xl border border-line sm:grid-cols-2">
                {t.overview.map(([k, v]) => (
                  <div key={k} className="border-b border-line bg-white px-5 py-4 sm:[&:nth-child(odd)]:border-r">
                    <dt className="eyebrow text-ink-muted">{k}</dt>
                    <dd className="mt-1 text-[1rem] leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                <div>
                  <SubHeading>Instructions for learners</SubHeading>
                  <ol className="mt-4 space-y-4">
                    {t.instructions.map((s, i) => (
                      <li key={s} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3">
                        <span aria-hidden className="num grid h-7 w-7 place-items-center rounded-full border border-accent/40 bg-lavender-soft font-mono text-xs font-semibold text-plum">{i + 1}</span>
                        <span className="sr-only">Step {i + 1}. </span>
                        <p className="leading-relaxed">{s}</p>
                      </li>
                    ))}
                  </ol>
                  {t.requirements && (
                    <p className="mt-5 rounded-lg bg-paper px-4 py-3"><span className="font-semibold text-plum">Your product must be:</span> {t.requirements.replace(/^Your product must be /, "")}</p>
                  )}
                </div>
                <div className="space-y-4">
                  <div className="rounded-xl border border-line bg-lavender-soft/60 p-5">
                    <h4 className="font-sans text-base font-semibold text-plum">Expected outputs</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-accent">{t.outputs.map((o) => <li key={o}>{o}</li>)}</ul>
                  </div>
                  {t.materials && (
                    <div className="rounded-xl border border-line bg-white p-5">
                      <h4 className="font-sans text-base font-semibold text-plum">Material list</h4>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed">{t.materials.allowed}</p>
                      {t.materials.notAllowed && <p className="mt-2 text-[0.9375rem] leading-relaxed"><span className="font-semibold">Not allowed:</span> {t.materials.notAllowed}</p>}
                    </div>
                  )}
                  <div className="rounded-xl border border-line bg-white p-5">
                    <h4 className="font-sans text-base font-semibold text-plum">Success criteria</h4>
                    <p className="mt-1 text-sm text-ink-muted">The rubric&rsquo;s criteria and weights.</p>
                    <ul className="mt-3 divide-y divide-line">
                      {t.rubric.map((r) => (
                        <li key={r.criterion} className="flex items-baseline justify-between gap-3 py-2">
                          <span className="text-[0.9375rem] font-medium">{r.criterion}</span>
                          <span className="num font-mono text-sm text-plum">{r.weight}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <SubHeading>Analytic rubric</SubHeading>
                <p className="mt-3 flex gap-3 rounded-lg border-l-[3px] border-warning bg-warning/[0.06] px-4 py-3 text-[0.9375rem]">
                  <ShieldAlert aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
                  <span><span className="font-semibold">Safety check. </span>{t.safety}</span>
                </p>
                <div className="table-scroll mt-4">
                  <table className="table-academic min-w-[58rem]">
                    <caption className="sr-only">{e.title} analytic rubric</caption>
                    <thead>
                      <tr>
                        <th scope="col" className="sticky left-0 z-10 w-56 !bg-lavender">Criterion (weight)</th>
                        {levelHeads.map((h) => (
                          <th scope="col" key={h}>
                            <span className="num font-mono text-base">{h.split(" – ")[0]}</span>
                            <span className="ml-1.5">{h.split(" – ")[1]}</span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {t.rubric.map((r, i) => (
                        <tr key={r.criterion} className={i % 2 ? "bg-paper/60" : undefined}>
                          <th scope="row" className="sticky left-0 z-10 border-r border-line bg-white">
                            <span className="text-plum">{r.criterion}</span> <span className="num font-mono text-sm font-normal text-ink-muted">({r.weight}%)</span>
                            <span className="mt-1 block text-sm font-normal leading-snug text-ink-muted">{r.trait}</span>
                          </th>
                          {r.levels.map((l, j) => <td key={j}>{l}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-[0.9375rem] text-ink-muted"><span className="font-semibold text-ink">Score</span> = sum of (level ÷ 4 × weight), out of 100. Example: {t.example}</p>
              </div>

              <div className="mt-12 grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
                <SubHeading>How this task measures the outcome</SubHeading>
                <p className="max-w-prose text-lg leading-relaxed">{t.measures}</p>
              </div>

              {t.changes && (
                <div className="mt-12">
                  <SubHeading>From my first rubric to this one</SubHeading>
                  <div className="table-scroll mt-4">
                    <table className="table-academic min-w-[40rem]">
                      <thead><tr><th scope="col">My first criterion</th><th scope="col">Change</th><th scope="col">Why</th></tr></thead>
                      <tbody>{t.changes.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
                    </table>
                  </div>
                </div>
              )}
            </EntrySection>
          );
        })}
      </div>
    </div>
  );
}
