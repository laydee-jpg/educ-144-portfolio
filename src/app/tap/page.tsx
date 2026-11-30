import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { calendar, objectives, tap, weights } from "@/content/plan";
import { entries, entryHref } from "@/content/entries";
import { PageHeader } from "@/components/entry";
import { SectionHeading } from "@/components/page-parts";
import { RouteChip, routeMeta } from "@/components/chips";
import { TapTable } from "@/components/tap-table";
import { WeightsChart } from "@/components/weights-chart";
import type { Route } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Term Assessment Plan" };

export default function TapPage() {
  const entryMap = Object.fromEntries(
    entries.map((e) => [e.id, { id: e.id, title: e.title, component: e.component, status: e.status, href: entryHref(e.id) }]),
  );
  const ids = (r: Route) => objectives.filter((o) => o.route === r).map((o) => o.id);
  const formativeCount = entries.filter((e) => e.component === "Formative").length;

  const routes: { r: Route; note: string; links: { href: string; label: string }[] }[] = [
    { r: "EX", note: "Assessed in the term examination", links: [{ href: "/tos", label: "TOS" }, { href: "/mock-exam", label: "Mock Exam" }] },
    { r: "WW", note: "Minimum 2 objectives", links: [{ href: "/assignments", label: "Assignments" }] },
    { r: "PT", note: "Minimum 2 objectives", links: [{ href: "/performance-task", label: "Performance Tasks" }] },
  ];
  // Teaching order, coloured by route, for the distribution strip.
  const strip = tap.map((row) => objectives.find((o) => o.id === row.objectiveId)!);

  return (
    <div>
      <PageHeader eyebrow="B · Term Assessment Plan" title="Term 1 Assessment Plan">
        Grade 5 Science, {calendar.schoolYear}. Every objective is listed in teaching order with its week, an
        ungraded formative task, its summative route and the routing rule from Assignment 2, Part 3. Click any task
        to open its entry.
      </PageHeader>

      {/* Distribution summary + routing at a glance */}
      <section aria-labelledby="routing-h" className="mb-12">
        <h2 id="routing-h" className="sr-only">Routing at a glance</h2>
        <div className="rounded-2xl border border-line bg-white p-5 shadow-soft sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="eyebrow">Routing at a glance</p>
            <p className="text-sm text-ink-muted">
              <span className="num font-mono font-semibold text-ink">{tap.length}</span> objectives ·{" "}
              <span className="num font-mono font-semibold text-ink">{formativeCount}</span> <RouteChip route="Formative" short className="align-middle" /> formative entries
            </p>
          </div>

          <ol aria-label="Objectives in teaching order, by summative route" className="mt-4 flex gap-1">
            {strip.map((o) => (
              <li key={o.id} className="min-w-0 flex-1">
                <Link href={`#row-${o.id}`} className="group block rounded-md focus-visible:outline-offset-2" title={`${o.id}: ${o.outcome}`}>
                  <span className={cn("block h-2.5 rounded-full transition-[height] group-hover:h-3.5", routeMeta[o.route].dot)} />
                  <span className="mt-1.5 block text-center text-xs font-semibold text-ink-muted group-hover:text-plum">
                    {o.id}<span className="sr-only">, {routeMeta[o.route].label}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <ul className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
            {routes.map(({ r, note, links }) => (
              <li key={r} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <RouteChip route={r} />
                  <span className="num font-mono text-2xl text-ink">{ids(r).length}</span>
                </div>
                <p className="text-sm font-medium text-ink">{ids(r).join(" · ")}</p>
                <p className="flex items-center gap-1.5 text-sm text-ink-muted">
                  {r !== "EX" && <Check aria-hidden className="h-4 w-4 text-decide-move" strokeWidth={2.5} />}
                  {note}{r !== "EX" && <span className="sr-only">: met</span>}
                </p>
                <p className="text-sm">
                  {links.map((l, i) => (
                    <span key={l.href}>{i > 0 && " · "}<Link className="link-ink" href={l.href}>{l.label}</Link></span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="plan-h">
        <SectionHeading id="plan-h" label="The plan" title="Objectives in teaching order">
          Grouped by teaching window. The learning outcome leads each row; open any task to see its full entry,
          reflection and output.
        </SectionHeading>
        <TapTable rows={tap} objectives={objectives} entries={entryMap} />
        <p className="mt-5 max-w-prose text-sm text-ink-muted">
          Note: my Assignment 2, Step 0 and the TOS name this term &ldquo;First Quarter&rdquo;. This plan follows the
          three-term calendar, so the same period is Term 1. Weights and dates come from published summaries of
          DO 015, s. 2026 and the DepEd SY 2026–2027 calendar.
        </p>
      </section>

      <section aria-labelledby="context-h" className="mt-16">
        <SectionHeading id="context-h" label="Grading context" title="Weights and calendar" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <section aria-labelledby="weights-h" className="min-w-0 rounded-2xl border border-line bg-white p-5 sm:p-6">
            <h3 id="weights-h" className="text-xl">Component weights · DO 015, s. 2026</h3>
            <p className="mt-1 text-sm text-ink-muted">Science, Key Stage 2. Formative tasks are not used in grade computation.</p>
            <div className="mt-4 grid min-w-0 items-center gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <WeightsChart data={weights} />
              <div className="table-scroll min-w-0">
                <table className="table-academic">
                  <caption className="sr-only">Weights, required tasks per term, and planned tasks</caption>
                  <thead><tr><th scope="col">Component</th><th scope="col" className="text-right">Weight</th><th scope="col">Per term</th><th scope="col">Planned</th></tr></thead>
                  <tbody>
                    {weights.map((w) => (
                      <tr key={w.key}>
                        <th scope="row"><RouteChip route={w.key} short /></th>
                        <td className="num text-right font-mono">{w.weight}%</td>
                        <td>{w.perTerm}</td>
                        <td className="font-mono text-sm">{w.planned}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section aria-labelledby="cal-h" className="min-w-0 rounded-2xl border border-line bg-white p-5 sm:p-6">
            <h3 id="cal-h" className="text-xl">Three-term calendar</h3>
            <dl className="mt-3 divide-y divide-line text-[0.9375rem]">
              <div className="grid grid-cols-[7rem_1fr] gap-3 py-2"><dt className="font-semibold text-plum">{calendar.term}</dt><dd>Opening {calendar.opening}</dd></div>
              <div className="grid grid-cols-[7rem_1fr] gap-3 py-2"><dt className="font-semibold text-plum">Classes</dt><dd>{calendar.classes}</dd></div>
              <div className="grid grid-cols-[7rem_1fr] gap-3 py-2"><dt className="font-semibold text-plum">End of term</dt><dd>{calendar.endOfTerm}</dd></div>
            </dl>
            <ol className="mt-4 space-y-3 border-t border-line pt-4">
              {calendar.summativeTests.map((s) => (
                <li key={s.label} className="grid grid-cols-[auto_1fr] gap-x-3 text-[0.9375rem]">
                  <span aria-hidden className="mt-2 h-2 w-2 rounded-full bg-route-ex" />
                  <div>
                    <p className="font-semibold text-ink">{s.label} <span className="font-normal text-ink-muted">· {s.when}</span></p>
                    <p className="text-sm text-ink-muted">{s.covers} · {s.cap}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </section>
    </div>
  );
}
