import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText, Table2 } from "lucide-react";
import type { Entry, Objective, TapRow } from "@/lib/types";
import { objectives, tap } from "@/content/plan";
import { entryById, entryHref } from "@/content/entries";
import { beliefs } from "@/content/site";
import { DraftBadge, IdBadge, ObjectiveChip, RouteChip } from "@/components/chips";
import { asset } from "@/lib/utils";

export { PageHeader } from "@/components/page-parts";

const category: Record<Entry["section"], string> = {
  quizzes: "Quiz",
  assignments: "Written work",
  "exit-tickets": "Exit ticket",
  "performance-task": "Performance task",
  tos: "Table of specifications",
  "mock-exam": "Term examination",
};

function TaskList({ ids, current }: { ids: string[]; current: string }) {
  return (
    <ul className="space-y-1">
      {ids.map((id) => {
        const e = entryById[id];
        if (!e) return null;
        return (
          <li key={id} className="flex items-baseline gap-2">
            <span className="text-xs font-semibold text-ink-muted">{id}</span>
            {id === current ? (
              <span className="font-medium text-ink">{e.title} <span className="text-ink-muted">(this entry)</span></span>
            ) : (
              <Link href={entryHref(id)} className="link-ink font-medium">{e.title}</Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* One objective's alignment: competency → outcome → formative → summative → routing rule. */
function AlignmentDetail({ o, row, current }: { o: Objective; row?: TapRow; current: string }) {
  return (
    <dl className="grid gap-x-8 gap-y-5 text-[0.9375rem] md:grid-cols-3">
      <div>
        <dt className="eyebrow text-ink-muted">Formative task</dt>
        <dd className="mt-2 space-y-2">
          <RouteChip route="Formative" short />
          {row && <TaskList ids={row.formative} current={current} />}
        </dd>
      </div>
      <div>
        <dt className="eyebrow text-ink-muted">Summative route</dt>
        <dd className="mt-2 space-y-2">
          <RouteChip route={o.route} />
          {row && <TaskList ids={row.summative} current={current} />}
        </dd>
      </div>
      <div>
        <dt className="eyebrow text-ink-muted">Routing rule</dt>
        <dd className="mt-2 leading-relaxed">
          <span className="font-semibold text-plum">{o.rule}.</span> {o.ruleWhy}
        </dd>
      </div>
    </dl>
  );
}

function Alignment({ entry }: { entry: Entry }) {
  const objs = entry.objectiveIds.map((id) => objectives.find((o) => o.id === id)!).filter(Boolean);
  const rowFor = (id: string) => tap.find((r) => r.objectiveId === id);

  if (objs.length === 1) {
    const o = objs[0];
    return (
      <section aria-label={`${entry.id} alignment to the Term Assessment Plan`} className="border-y border-line bg-lavender-soft/70 px-5 py-7 sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-muted">
          <span className="eyebrow">Learning competency</span>
          <ObjectiveChip id={o.id} />
          <span className="font-mono text-xs">{o.code}</span>
        </div>
        <p className="mt-2 max-w-prose text-[0.9375rem] text-ink-muted">{o.competency}</p>

        <div className="mt-5 border-l-[3px] border-accent pl-5">
          <p className="eyebrow">Learning outcome</p>
          <p className="mt-1.5 max-w-prose font-serif text-[1.5rem] leading-snug text-plum sm:text-[1.75rem]">{o.outcome}</p>
          <p className="mt-2 text-sm text-ink-muted">{o.level} · {o.band}</p>
        </div>

        <div className="mt-7 border-t border-line pt-6">
          <AlignmentDetail o={o} row={rowFor(o.id)} current={entry.id} />
        </div>
      </section>
    );
  }

  return (
    <section aria-label={`${entry.id} alignment to the Term Assessment Plan`} className="border-y border-line bg-lavender-soft/70 px-5 py-7 sm:px-8">
      <p className="eyebrow">Learning outcomes · {objs.length} TAP rows</p>
      <ol className="mt-4 divide-y divide-line rounded-xl border border-line bg-white">
        {objs.map((o) => {
          const row = rowFor(o.id);
          return (
            <li key={o.id} className="grid gap-3 px-4 py-4 sm:px-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <ObjectiveChip id={o.id} />
                  <span className="font-mono text-xs text-ink-muted">{o.code}</span>
                  {row && <span className="text-xs text-ink-muted">· {row.weeks}</span>}
                </div>
                <p className="mt-1.5 font-serif text-lg leading-snug text-plum">{o.outcome}</p>
                <p className="mt-0.5 text-sm text-ink-muted">{o.level} · {o.band}</p>
              </div>
              <div className="space-y-1.5 text-[0.9375rem]">
                <RouteChip route={o.route} />
                {row && <TaskList ids={row.summative} current={entry.id} />}
              </div>
              <p className="text-[0.9375rem] leading-relaxed"><span className="font-semibold text-plum">{o.rule}.</span> {o.ruleWhy}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const reflectionLabels = ["Learning outcome", "Assessment rationale", "Cognitive level", "Revision"] as const;

/* Split a leading "Planned revision:" / "Correction already made:" tag off the revision text for display only. */
function splitTag(text: string) {
  const m = text.match(/^(Planned revision|Corrections? already made|From first draft to final):\s*/);
  return m ? { tag: m[1], body: text.slice(m[0].length) } : { tag: undefined, body: text };
}

export function Reflection({ entry }: { entry: Entry }) {
  const r = entry.reflection;
  const belief = beliefs.find((b) => b.n === entry.philosophyLink);
  const values = [r.outcome, r.rationale, r.cognitive, r.revision];
  return (
    <section aria-labelledby={`${entry.id}-reflection`} className="px-5 py-8 sm:px-8 sm:py-10">
      <div className="grid gap-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-10">
        <div>
          <p className="eyebrow">Reflection</p>
          <h3 id={`${entry.id}-reflection`} className="mt-2 text-2xl">Looking back on {entry.id}</h3>
        </div>
        <div>
          <ol className="space-y-6">
            {reflectionLabels.map((label, i) => {
              const isRevision = label === "Revision";
              const { tag, body } = isRevision ? splitTag(values[i]) : { tag: undefined, body: values[i] };
              return (
                <li key={label} className={isRevision ? "rounded-xl border border-accent/25 bg-lavender-soft p-5" : undefined}>
                  <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-plum">
                    <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                    {label}
                    {tag && <span className="rounded border border-accent/30 bg-white px-1.5 py-0.5 font-mono text-[0.6875rem] uppercase tracking-wider text-accent">{tag}</span>}
                  </p>
                  <p className="mt-1.5 max-w-prose font-serif text-[1.125rem] leading-[1.7] text-ink">
                    {tag ? `${body}` : body}
                  </p>
                </li>
              );
            })}
          </ol>
          {belief && (
            <p className="mt-6 max-w-prose border-t border-line pt-4 text-[0.9375rem] text-ink-muted">
              <span className="font-semibold text-plum">Connects to my philosophy:</span>{" "}
              <Link className="link-ink" href={`/introduction#belief-${belief.n}`}>Belief {belief.n}, &ldquo;{belief.title.replace(/\.$/, "")}&rdquo;</Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function EntryHeader({ entry }: { entry: Entry }) {
  return (
    <header className="px-5 pb-7 pt-7 sm:px-8 sm:pt-9">
      <div className="flex flex-wrap items-center gap-2.5">
        <IdBadge id={entry.id} />
        <span className="eyebrow text-ink-muted">{category[entry.section]}</span>
        <span aria-hidden className="h-4 w-px bg-line" />
        <RouteChip route={entry.component} />
        {entry.status === "draft" && <DraftBadge />}
      </div>
      <h2 id={`${entry.id}-title`} className="mt-4 text-[1.875rem] sm:text-[2.375rem]">{entry.title}</h2>
      <p className="mt-3 max-w-prose text-lg leading-relaxed text-ink-muted">{entry.summary}</p>
    </header>
  );
}

export function EntryLinks({ entry }: { entry: Entry }) {
  return (
    <nav aria-label={`${entry.id} links`} className="no-print flex flex-wrap items-center gap-2 border-t border-line bg-paper/60 px-5 py-4 sm:px-8">
      <Link href={`/tap#row-${entry.objectiveIds[0]}`} className="btn btn-sm h-10 gap-1.5 text-sm border-plum/30 bg-white px-4 font-semibold text-plum hover:border-accent hover:bg-lavender-soft">
        <ArrowLeft aria-hidden className="h-4 w-4" /> Back to TAP row {entry.objectiveIds[0]}
      </Link>
      <Link href={`/appendix#A-${entry.id}`} className="btn btn-ghost btn-sm h-10 gap-1.5 text-sm px-3 font-semibold text-plum hover:bg-lavender-soft">
        <Table2 aria-hidden className="h-4 w-4" /> Appendix A-{entry.id}
      </Link>
      {entry.pdf && (
        <a href={asset(entry.pdf)} className="btn btn-ghost btn-sm h-10 gap-1.5 text-sm px-3 font-semibold text-plum hover:bg-lavender-soft" target="_blank" rel="noreferrer">
          <FileText aria-hidden className="h-4 w-4" /> Original PDF <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </nav>
  );
}

export function EntrySection({ entry, children }: { entry: Entry; children?: React.ReactNode }) {
  return (
    <article id={entry.id} aria-labelledby={`${entry.id}-title`} className="fade-in scroll-mt-28 overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
      <EntryHeader entry={entry} />
      <Alignment entry={entry} />
      {children && (
        <section aria-label={`${entry.id} assessment`} className="px-5 py-8 sm:px-8 sm:py-10">
          <p className="eyebrow mb-5">The assessment</p>
          {children}
        </section>
      )}
      <div className="border-t border-line">
        <Reflection entry={entry} />
      </div>
      <EntryLinks entry={entry} />
    </article>
  );
}
