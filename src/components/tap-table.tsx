"use client";

import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Objective, Route, TapRow, Entry } from "@/lib/types";
import { RouteChip, routeMeta } from "@/components/chips";
import { cn } from "@/lib/utils";

type Props = {
  rows: TapRow[];
  objectives: Objective[];
  entries: Record<string, Pick<Entry, "id" | "title" | "component" | "status"> & { href: string }>;
};

const filters: ("All" | Route)[] = ["All", "EX", "WW", "PT"];

function TaskLink({ e }: { e: Props["entries"][string] }) {
  return (
    <Link
      href={e.href}
      className="group/task -mx-2 flex min-h-10 items-start gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-lavender-soft focus-visible:bg-lavender-soft"
    >
      <span className="mt-0.5 inline-flex min-w-10 shrink-0 justify-center rounded border border-plum/20 bg-white px-1 py-px text-[0.75rem] font-semibold text-plum">
        {e.id}
      </span>
      <span className="flex-1 text-[0.9375rem] font-medium leading-snug text-accent underline decoration-accent/30 underline-offset-[3px] group-hover/task:text-plum group-hover/task:decoration-plum">
        {e.title}
      </span>
      <ArrowRight aria-hidden className="mt-1 h-3.5 w-3.5 shrink-0 text-accent opacity-0 transition-[opacity,transform] group-hover/task:translate-x-0.5 group-hover/task:opacity-100" />
    </Link>
  );
}

/* Group consecutive rows that share a teaching window. */
function byWeeks(rows: TapRow[]) {
  const groups: { weeks: string; dates: string; rows: TapRow[] }[] = [];
  for (const r of rows) {
    const last = groups[groups.length - 1];
    if (last && last.weeks === r.weeks) last.rows.push(r);
    else groups.push({ weeks: r.weeks, dates: r.dates, rows: [r] });
  }
  return groups;
}

export function TapTable({ rows, objectives, entries }: Props) {
  const [filter, setFilter] = useState<"All" | Route>("All");
  const [active, setActive] = useState<string | null>(null);
  const obj = (id: string) => objectives.find((o) => o.id === id)!;
  const shown = rows.filter((r) => filter === "All" || obj(r.objectiveId).route === filter);
  const groups = byWeeks(shown);
  const count = (f: "All" | Route) => (f === "All" ? rows.length : rows.filter((r) => obj(r.objectiveId).route === f).length);

  // Track the selected row from the URL hash (e.g. "Back to TAP row O3"). On phones the table
  // is hidden, so #row-Ox links scroll to the matching card instead.
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id.startsWith("row-")) { setActive(null); return; }
      setActive(id.replace(/^row-/, "").replace(/-m$/, ""));
      const el = document.getElementById(id);
      if (el && el.offsetParent === null) document.getElementById(`${id}-m`)?.scrollIntoView();
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  return (
    <div>
      {/* Filter bar */}
      <div className="no-print mb-5 flex flex-wrap items-center gap-x-4 gap-y-3">
        <div role="group" aria-label="Filter by summative route" className="inline-flex flex-wrap gap-1 rounded-xl border border-line bg-white p-1">
          {filters.map((f) => {
            const on = filter === f;
            const Icon = f === "All" ? null : routeMeta[f].icon;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3.5 text-sm font-semibold transition-colors",
                  on ? "bg-plum text-white shadow-soft" : "text-ink-muted hover:bg-lavender-soft hover:text-plum",
                )}
              >
                {Icon && <Icon aria-hidden className="h-4 w-4" />}
                {f === "All" ? "All objectives" : <><span className="font-mono">{f}</span><span className="hidden font-medium sm:inline">· {routeMeta[f].label}</span></>}
                <span className={cn("num ml-0.5 rounded px-1.5 font-mono text-xs", on ? "bg-white/20" : "bg-paper")}>{count(f)}</span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-ink-muted" aria-live="polite">{shown.length} of {rows.length} objectives shown</p>
      </div>

      {/* Desktop / tablet table. At lg+ the container does not scroll, so the header can stick under the site header. */}
      <div className="hidden rounded-2xl border border-line bg-white shadow-soft md:block md:overflow-x-auto lg:overflow-visible">
        <table className="w-full min-w-[56rem] table-fixed border-separate border-spacing-0 text-[0.9375rem] leading-relaxed lg:min-w-0">
          <caption className="sr-only">
            Term 1 Assessment Plan: each objective grouped by teaching week, with learning outcome, ungraded formative tasks, summative route and routing rule.
          </caption>
          <colgroup>
            <col className="w-[5.5rem]" />
            <col className="w-[31%]" />
            <col className="w-[21%]" />
            <col className="w-[21%]" />
            <col />
          </colgroup>
          <thead className="lg:sticky lg:top-[var(--header-h)] lg:z-20">
            <tr className="text-left">
              {[
                ["Objective", ""],
                ["Competency and learning outcome", ""],
                ["Formative task", "UNGRADED"],
                ["Summative route", "EX · WW · PT"],
                ["Routing rule", "Assignment 2, Part 3"],
              ].map(([h, sub], i) => (
                <th
                  key={h}
                  scope="col"
                  className={cn(
                    "border-b-[1.5px] border-plum/25 bg-lavender-soft px-4 py-3 align-bottom text-[0.8125rem] font-semibold tracking-[0.02em] text-plum",
                    i === 0 && "rounded-tl-2xl", i === 4 && "rounded-tr-2xl",
                  )}
                >
                  {h}
                  {sub && <span className="mt-0.5 block font-mono text-[0.6875rem] font-medium tracking-wider text-ink-muted">{sub}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groups.map((g) => (
              <Fragment key={g.weeks + g.rows[0].objectiveId}>
                <tr>
                  <th colSpan={5} scope="colgroup" className="border-b border-line bg-paper px-4 py-2.5 text-left">
                    <span className="font-serif text-lg font-medium text-plum">{g.weeks}</span>
                    <span className="ml-3 font-mono text-xs text-ink-muted">{g.dates}</span>
                  </th>
                </tr>
                {g.rows.map((r) => {
                  const o = obj(r.objectiveId);
                  const isActive = active === o.id;
                  return (
                    <tr
                      key={r.objectiveId}
                      id={`row-${o.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "scroll-mt-40 transition-colors hover:bg-lavender-soft/50 [&>*]:border-b [&>*]:border-line [&>*]:px-4 [&>*]:py-4 [&>*]:align-top",
                        isActive && "bg-lavender-soft/70 [&>th]:shadow-[inset_3px_0_0_var(--color-accent)]",
                      )}
                    >
                      <th scope="row" className="text-left font-normal">
                        <span className="block font-mono text-[0.6875rem] text-ink-muted">#{String(r.order).padStart(2, "0")}</span>
                        <span className="mt-1 inline-flex rounded-md bg-plum px-2 py-0.5 text-sm font-semibold text-white">{o.id}</span>
                        {isActive && <span className="mt-2 block font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-accent">Selected</span>}
                      </th>
                      <td>
                        <p className="font-mono text-xs text-ink-muted">{o.code}</p>
                        <p className="mt-1 font-serif text-[1.1875rem] leading-snug text-plum">{o.outcome}</p>
                        <p className="mt-1.5 text-sm text-ink-muted">{o.level} · {o.band}</p>
                        <details className="group/abcd mt-2 text-sm">
                          <summary className="inline-flex min-h-8 cursor-pointer list-none items-center gap-1 font-medium text-accent hover:text-plum [&::-webkit-details-marker]:hidden">
                            <span aria-hidden className="transition-transform group-open/abcd:rotate-90">›</span> ABCD objective
                          </summary>
                          <p className="mt-1 leading-relaxed text-ink">{o.abcd}</p>
                        </details>
                      </td>
                      <td>
                        <RouteChip route="Formative" short className="mb-2" />
                        {r.formative.map((id) => <TaskLink key={id} e={entries[id]} />)}
                      </td>
                      <td>
                        <RouteChip route={o.route} className="mb-2" />
                        {r.summative.map((id) => <TaskLink key={id} e={entries[id]} />)}
                        {r.summativeNote && <p className="mt-1.5 text-sm leading-snug text-ink-muted">{r.summativeNote}</p>}
                      </td>
                      <td className="text-[0.9375rem]">
                        <p className="font-semibold text-plum">{o.rule}</p>
                        <p className="mt-0.5 leading-relaxed text-ink">{o.ruleWhy}</p>
                      </td>
                    </tr>
                  );
                })}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phone cards */}
      <div className="space-y-8 md:hidden">
        {groups.map((g) => (
          <section key={g.weeks + g.rows[0].objectiveId} aria-label={`${g.weeks}, ${g.dates}`}>
            <p className="mb-3 flex items-baseline gap-3 border-b border-line pb-2">
              <span className="font-serif text-lg text-plum">{g.weeks}</span>
              <span className="font-mono text-xs text-ink-muted">{g.dates}</span>
            </p>
            <ol className="space-y-4">
              {g.rows.map((r) => {
                const o = obj(r.objectiveId);
                const isActive = active === o.id;
                return (
                  <li
                    key={r.objectiveId}
                    id={`row-${o.id}-m`}
                    className={cn("scroll-mt-28 rounded-2xl border border-line bg-white p-4 shadow-soft", isActive && "border-accent ring-2 ring-accent/25")}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-plum px-2 py-0.5 text-sm font-semibold text-white">{o.id}</span>
                      <span className="font-mono text-xs text-ink-muted">#{String(r.order).padStart(2, "0")} · {o.code}</span>
                    </div>
                    <p className="mt-2 font-serif text-lg leading-snug text-plum">{o.outcome}</p>
                    <p className="text-sm text-ink-muted">{o.level} · {o.band}</p>
                    <div className="mt-4 space-y-1 border-t border-line pt-3">
                      <RouteChip route="Formative" short className="mb-1" />
                      {r.formative.map((id) => <TaskLink key={id} e={entries[id]} />)}
                    </div>
                    <div className="mt-3 space-y-1 border-t border-line pt-3">
                      <RouteChip route={o.route} className="mb-1" />
                      {r.summative.map((id) => <TaskLink key={id} e={entries[id]} />)}
                      {r.summativeNote && <p className="text-sm text-ink-muted">{r.summativeNote}</p>}
                    </div>
                    <p className="mt-3 border-t border-line pt-3 text-[0.9375rem]"><span className="font-semibold text-plum">{o.rule}.</span> {o.ruleWhy}</p>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
