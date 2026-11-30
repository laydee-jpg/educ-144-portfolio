"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Objective, Route, TapRow, Entry } from "@/lib/types";
import { RouteChip } from "@/components/chips";
import { cn } from "@/lib/utils";

type Props = {
  rows: TapRow[];
  objectives: Objective[];
  entries: Record<string, Pick<Entry, "id" | "title" | "component" | "status"> & { href: string }>;
};

const filters: ("All" | Route)[] = ["All", "EX", "WW", "PT"];

function TaskLink({ e }: { e: Props["entries"][string] }) {
  return (
    <Link href={e.href} className="group flex items-start gap-2 rounded-lg px-2 py-1 hover:bg-lavender">
      <span className="mt-0.5 shrink-0 rounded bg-plum px-1.5 py-0.5 text-[11px] font-bold text-white">{e.id}</span>
      <span className="text-sm font-semibold text-plum underline decoration-plum/30 underline-offset-2 group-hover:decoration-plum">
        {e.title}
      </span>
    </Link>
  );
}

export function TapTable({ rows, objectives, entries }: Props) {
  const [filter, setFilter] = useState<"All" | Route>("All");
  const obj = (id: string) => objectives.find((o) => o.id === id)!;
  const shown = rows.filter((r) => filter === "All" || obj(r.objectiveId).route === filter);

  // On phones the table is hidden, so send #row-Ox links to the matching card instead.
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id.startsWith("row-")) return;
      const el = document.getElementById(id);
      if (el && el.offsetParent === null) document.getElementById(`${id}-m`)?.scrollIntoView();
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  return (
    <div>
      <div role="group" aria-label="Filter by summative route" className="no-print mb-4 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">Show:</span>
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn("btn btn-sm rounded-full", filter === f ? "btn-primary" : "btn-ghost border border-base-300 bg-white")}
          >
            {f === "All" ? "All objectives" : f}
          </button>
        ))}
        <span className="text-sm text-ink-muted" aria-live="polite">{shown.length} of {rows.length} shown</span>
      </div>

      {/* Desktop / tablet table */}
      <div className="hidden overflow-x-auto rounded-2xl border border-base-300 bg-white md:block">
        <table className="table align-top">
          <caption className="sr-only">Term 1 Assessment Plan: each objective with week, learning outcome, ungraded formative tasks, summative route and routing rule.</caption>
          <thead className="bg-plum text-white">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Week</th>
              <th scope="col" className="min-w-56">Competency and learning outcome</th>
              <th scope="col" className="min-w-52">Formative task <span className="font-normal">(UNGRADED)</span></th>
              <th scope="col" className="min-w-52">Summative route</th>
              <th scope="col" className="min-w-56">Routing rule (Assignment 2, Part 3)</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => {
              const o = obj(r.objectiveId);
              return (
                <tr key={r.objectiveId} id={`row-${o.id}`} className="scroll-mt-28 border-base-300 hover:bg-base-200/60">
                  <th scope="row" className="align-top">
                    <span className="rounded-lg bg-lavender px-2 py-1 text-sm font-bold text-plum">{o.id}</span>
                  </th>
                  <td className="align-top text-sm"><div className="font-semibold">{r.weeks}</div><div className="text-ink-muted">{r.dates}</div></td>
                  <td className="align-top">
                    <div className="text-xs text-ink-muted">{o.code}</div>
                    <div className="font-semibold">{o.outcome}</div>
                    <details className="mt-1 text-sm">
                      <summary className="cursor-pointer text-accent">ABCD objective</summary>
                      <p className="mt-1">{o.abcd}</p>
                    </details>
                    <div className="mt-1 text-xs text-ink-muted">{o.level} · {o.band}</div>
                  </td>
                  <td className="align-top">
                    <RouteChip route="Formative" short className="mb-1" />
                    {r.formative.map((id) => <TaskLink key={id} e={entries[id]} />)}
                  </td>
                  <td className="align-top">
                    <RouteChip route={o.route} className="mb-1" />
                    {r.summative.map((id) => <TaskLink key={id} e={entries[id]} />)}
                    {r.summativeNote && <p className="mt-1 px-2 text-xs text-ink-muted">{r.summativeNote}</p>}
                  </td>
                  <td className="align-top text-sm"><span className="font-bold text-plum">{o.rule}.</span> {o.ruleWhy}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ol className="space-y-4 md:hidden">
        {shown.map((r) => {
          const o = obj(r.objectiveId);
          return (
            <li key={r.objectiveId} id={`row-${o.id}-m`} className="rounded-2xl border border-base-300 bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-lavender px-2 py-1 text-sm font-bold text-plum">{o.id}</span>
                <span className="text-sm font-semibold">{r.weeks}</span>
                <span className="text-sm text-ink-muted">{r.dates}</span>
              </div>
              <p className="mt-2 text-xs text-ink-muted">{o.code}</p>
              <p className="font-semibold">{o.outcome}</p>
              <p className="text-xs text-ink-muted">{o.level} · {o.band}</p>
              <div className="mt-3"><RouteChip route="Formative" short />{r.formative.map((id) => <TaskLink key={id} e={entries[id]} />)}</div>
              <div className="mt-3"><RouteChip route={o.route} />{r.summative.map((id) => <TaskLink key={id} e={entries[id]} />)}</div>
              <p className="mt-3 text-sm"><span className="font-bold text-plum">{o.rule}.</span> {o.ruleWhy}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
