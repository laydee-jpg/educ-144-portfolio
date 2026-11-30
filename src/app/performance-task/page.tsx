import type { Metadata } from "next";
import { entries } from "@/content/entries";
import { performanceTasks } from "@/content/tasks";
import { EntrySection, PageHeader } from "@/components/entry";

export const metadata: Metadata = { title: "Performance Tasks" };

const levelHeads = ["4 – Exemplary", "3 – Proficient", "2 – Developing", "1 – Beginning"];

export default function PerformanceTaskPage() {
  const list = entries.filter((e) => e.section === "performance-task");
  return (
    <div>
      <PageHeader eyebrow="F · Performance-Based Assessment" title="Performance Tasks">
        Performance tasks carry the largest weight in Science (PT 50%). Assignment 2 routes O4 and O7 here under Rule 2,
        because only doing the task shows that learners can do it. Each task has a real purpose, an audience, a product,
        and a weighted analytic rubric with single-trait criteria.
      </PageHeader>
      <div className="space-y-10">
        {list.map((e) => {
          const t = performanceTasks.find((p) => p.id === e.id)!;
          return (
            <EntrySection key={e.id} entry={e}>
              <div className="overflow-x-auto rounded-2xl border border-base-300">
                <table className="table">
                  <caption className="sr-only">{e.title} overview</caption>
                  <tbody>
                    {t.overview.map(([k, v]) => (
                      <tr key={k}><th scope="row" className="w-44 bg-lavender text-plum">{k}</th><td>{v}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[3fr_2fr]">
                <div>
                  <h3 className="text-xl font-bold text-plum">Instructions for learners</h3>
                  <ol className="mt-2 list-decimal space-y-1.5 pl-6">{t.instructions.map((s) => <li key={s}>{s}</li>)}</ol>
                  {t.requirements && <p className="mt-3"><span className="font-semibold">Your product must be:</span> {t.requirements.replace(/^Your product must be /, "")}</p>}
                </div>
                <div className="space-y-4">
                  <div className="rounded-2xl bg-base-200 p-4">
                    <h3 className="font-bold text-plum">Expected outputs</h3>
                    <ul className="mt-1 list-disc pl-5">{t.outputs.map((o) => <li key={o}>{o}</li>)}</ul>
                  </div>
                  {t.materials && (
                    <div className="rounded-2xl bg-base-200 p-4">
                      <h3 className="font-bold text-plum">Material list</h3>
                      <p className="mt-1 text-sm">{t.materials.allowed}</p>
                      {t.materials.notAllowed && <p className="mt-1 text-sm"><span className="font-semibold">Not allowed:</span> {t.materials.notAllowed}</p>}
                    </div>
                  )}
                </div>
              </div>

              <h3 className="mt-8 text-xl font-bold text-plum">Analytic rubric</h3>
              <p className="mt-1 rounded-lg border-l-4 border-warning bg-warning/10 px-3 py-2 text-sm"><span className="font-bold">Safety check. </span>{t.safety}</p>
              <div className="mt-3 overflow-x-auto rounded-2xl border border-base-300">
                <table className="table table-sm min-w-[52rem]">
                  <caption className="sr-only">{e.title} analytic rubric</caption>
                  <thead className="bg-plum text-white">
                    <tr>
                      <th scope="col" className="sticky left-0 z-10 w-48 bg-plum">Criterion (weight)</th>
                      {levelHeads.map((h) => <th scope="col" key={h}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {t.rubric.map((r) => (
                      <tr key={r.criterion} className="align-top">
                        <th scope="row" className="sticky left-0 z-10 bg-lavender text-plum">
                          {r.criterion} <span className="font-normal">({r.weight}%)</span>
                          <span className="mt-1 block text-xs font-normal text-ink-muted">{r.trait}</span>
                        </th>
                        {r.levels.map((l, i) => <td key={i}>{l}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-sm"><span className="font-semibold">Score</span> = sum of (level ÷ 4 × weight), out of 100. Example: {t.example}</p>

              <h3 className="mt-8 text-xl font-bold text-plum">How this task measures the outcome</h3>
              <p className="mt-2">{t.measures}</p>

              {t.changes && (
                <>
                  <h3 className="mt-8 text-xl font-bold text-plum">From my first rubric to this one</h3>
                  <div className="mt-2 overflow-x-auto rounded-2xl border border-base-300">
                    <table className="table table-sm">
                      <thead className="bg-lavender text-plum"><tr><th scope="col">My first criterion</th><th scope="col">Change</th><th scope="col">Why</th></tr></thead>
                      <tbody>{t.changes.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
                    </table>
                  </div>
                </>
              )}
            </EntrySection>
          );
        })}
      </div>
    </div>
  );
}
