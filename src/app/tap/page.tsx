import type { Metadata } from "next";
import Link from "next/link";
import { calendar, objectives, tap, weights } from "@/content/plan";
import { entries, entryHref } from "@/content/entries";
import { PageHeader } from "@/components/entry";
import { TapTable } from "@/components/tap-table";
import { WeightsChart } from "@/components/weights-chart";

export const metadata: Metadata = { title: "Term Assessment Plan" };

export default function TapPage() {
  const entryMap = Object.fromEntries(
    entries.map((e) => [e.id, { id: e.id, title: e.title, component: e.component, status: e.status, href: entryHref(e.id) }]),
  );
  const ww = objectives.filter((o) => o.route === "WW").map((o) => o.id);
  const pt = objectives.filter((o) => o.route === "PT").map((o) => o.id);
  const ex = objectives.filter((o) => o.route === "EX").map((o) => o.id);

  return (
    <div>
      <PageHeader eyebrow="B · Term Assessment Plan" title="Term 1 Assessment Plan">
        Grade 5 Science, {calendar.schoolYear}. Every objective is listed in teaching order with its week, an
        ungraded formative task, its summative route and the routing rule from Assignment 2, Part 3. Click any task
        to open its entry.
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <section aria-labelledby="weights-h" className="min-w-0 rounded-2xl border border-base-300 bg-white p-5 lg:col-span-2">
          <h2 id="weights-h" className="text-xl font-bold text-plum">Component weights · DO 015, s. 2026</h2>
          <p className="text-sm text-ink-muted">Science, Key Stage 2. Formative tasks are not used in grade computation.</p>
          <div className="mt-3 grid min-w-0 items-center gap-4 sm:grid-cols-2">
            <WeightsChart data={weights} />
            <div className="min-w-0 overflow-x-auto"><table className="table table-sm">
              <caption className="sr-only">Weights, required tasks per term, and planned tasks</caption>
              <thead><tr><th scope="col">Component</th><th scope="col">Weight</th><th scope="col">Per term</th><th scope="col">Planned</th></tr></thead>
              <tbody>
                {weights.map((w) => (
                  <tr key={w.key}><th scope="row">{w.key}</th><td>{w.weight}%</td><td>{w.perTerm}</td><td className="text-sm">{w.planned}</td></tr>
                ))}
              </tbody>
            </table></div>
          </div>
        </section>

        <section aria-labelledby="cal-h" className="min-w-0 rounded-2xl border border-base-300 bg-white p-5">
          <h2 id="cal-h" className="text-xl font-bold text-plum">Three-term calendar</h2>
          <dl className="mt-2 space-y-2 text-sm">
            <div><dt className="font-semibold">{calendar.term}</dt><dd>Opening {calendar.opening}</dd></div>
            <div><dt className="font-semibold">Classes</dt><dd>{calendar.classes}</dd></div>
            <div><dt className="font-semibold">End of term</dt><dd>{calendar.endOfTerm}</dd></div>
          </dl>
          <ul className="mt-3 space-y-1 border-t border-base-300 pt-3 text-sm">
            {calendar.summativeTests.map((s) => (
              <li key={s.label}><span className="font-semibold">{s.label}:</span> {s.when} · {s.covers} · {s.cap}</li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="routing-h" className="mt-6 rounded-2xl border border-base-300 bg-white p-5">
        <h2 id="routing-h" className="text-xl font-bold text-plum">Routing at a glance</h2>
        <ul className="mt-2 grid gap-2 text-sm sm:grid-cols-3">
          <li><span className="font-bold text-route-ex">EX</span> · {ex.join(", ")} → <Link className="link link-primary" href="/tos">TOS</Link> and <Link className="link link-primary" href="/mock-exam">Mock Exam</Link></li>
          <li><span className="font-bold text-route-ww">WW</span> · {ww.join(", ")} (minimum 2 ✓) → <Link className="link link-primary" href="/assignments">Assignments</Link></li>
          <li><span className="font-bold text-route-pt">PT</span> · {pt.join(", ")} (minimum 2 ✓) → <Link className="link link-primary" href="/performance-task">Performance Tasks</Link></li>
        </ul>
      </section>

      <section aria-labelledby="plan-h" className="mt-10">
        <h2 id="plan-h" className="mb-4 text-3xl font-bold text-plum">The plan</h2>
        <TapTable rows={tap} objectives={objectives} entries={entryMap} />
        <p className="mt-4 text-sm text-ink-muted">
          Note: my Assignment 2, Step 0 and the TOS name this term &ldquo;First Quarter&rdquo;. This plan follows the
          three-term calendar, so the same period is Term 1. Weights and dates come from published summaries of
          DO 015, s. 2026 and the DepEd SY 2026–2027 calendar.
        </p>
      </section>
    </div>
  );
}
