import Link from "next/link";
import type { Entry } from "@/lib/types";
import { objectives } from "@/content/plan";
import { beliefs } from "@/content/site";
import { DraftBadge, IdBadge, ObjectiveChip, RouteChip } from "@/components/chips";
import { asset } from "@/lib/utils";

export function Reflection({ entry }: { entry: Entry }) {
  const r = entry.reflection;
  const belief = beliefs.find((b) => b.n === entry.philosophyLink);
  const rows: [string, string][] = [
    ["Learning outcome", r.outcome],
    ["Assessment rationale", r.rationale],
    ["Cognitive level", r.cognitive],
    ["Revision", r.revision],
  ];
  return (
    <section aria-labelledby={`${entry.id}-reflection`} className="mt-6 rounded-2xl border border-plum/20 bg-lavender/60 p-5 sm:p-6">
      <h3 id={`${entry.id}-reflection`} className="text-xl font-bold text-plum">Reflection</h3>
      <dl className="mt-3 space-y-3">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-4">
            <dt className="font-bold text-plum">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {belief && (
        <p className="mt-4 border-t border-plum/15 pt-3 text-sm">
          <span className="font-semibold text-plum">Connects to my philosophy:</span>{" "}
          <Link className="link link-primary" href={`/introduction#belief-${belief.n}`}>Belief {belief.n}, &ldquo;{belief.title.replace(/\.$/, "")}&rdquo;</Link>
        </p>
      )}
    </section>
  );
}

export function EntryHeader({ entry }: { entry: Entry }) {
  const objs = objectives.filter((o) => entry.objectiveIds.includes(o.id));
  return (
    <header>
      <div className="flex flex-wrap items-center gap-2">
        <IdBadge id={entry.id} />
        <RouteChip route={entry.component} />
        {entry.status === "draft" && <DraftBadge />}
      </div>
      <h2 id={`${entry.id}-title`} className="mt-3 text-2xl font-bold sm:text-3xl">{entry.title}</h2>
      <p className="mt-2 text-ink-muted">{entry.summary}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold">Objectives:</span>
        {entry.objectiveIds.map((id) => <ObjectiveChip key={id} id={id} />)}
        <span className="text-ink-muted">· {Array.from(new Set(objs.map((o) => o.code))).join(", ")}</span>
      </div>
    </header>
  );
}

export function EntryLinks({ entry }: { entry: Entry }) {
  return (
    <nav aria-label={`${entry.id} links`} className="no-print mt-5 flex flex-wrap gap-2">
      <Link href={`/tap#row-${entry.objectiveIds[0]}`} className="btn btn-sm btn-outline btn-primary">← Back to TAP</Link>
      <Link href={`/appendix#A-${entry.id}`} className="btn btn-sm btn-ghost text-plum">See in Appendix</Link>
      {entry.pdf && (
        <a href={asset(entry.pdf)} className="btn btn-sm btn-ghost text-plum" target="_blank" rel="noreferrer">
          Original PDF ↗
        </a>
      )}
    </nav>
  );
}

export function EntrySection({ entry, children }: { entry: Entry; children?: React.ReactNode }) {
  return (
    <section id={entry.id} aria-labelledby={`${entry.id}-title`} className="fade-in scroll-mt-24 rounded-3xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-8">
      <EntryHeader entry={entry} />
      <div className="mt-6">{children}</div>
      <Reflection entry={entry} />
      <EntryLinks entry={entry} />
    </section>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="fade-in mb-10">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h1 className="mt-2 text-4xl font-bold text-plum sm:text-5xl">{title}</h1>
      {children && <div className="mt-4 max-w-3xl text-lg text-ink-muted">{children}</div>}
    </div>
  );
}
