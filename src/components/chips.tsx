import Link from "next/link";
import type { Component } from "@/lib/types";
import { cn } from "@/lib/utils";

const routeStyle: Record<Component, string> = {
  EX: "bg-route-ex text-white",
  WW: "bg-route-ww text-white",
  PT: "bg-route-pt text-white",
  Formative: "bg-lavender text-plum ring-1 ring-plum/30",
};

const routeLabel: Record<Component, string> = {
  EX: "EX · Examination",
  WW: "WW · Written Work",
  PT: "PT · Performance Task",
  Formative: "Formative · UNGRADED",
};

export function RouteChip({ route, short = false, className }: { route: Component; short?: boolean; className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide whitespace-nowrap", routeStyle[route], className)}
    >
      {short ? (route === "Formative" ? "UNGRADED" : route) : routeLabel[route]}
    </span>
  );
}

export function ObjectiveChip({ id }: { id: string }) {
  return (
    <Link
      href={`/tap#row-${id}`}
      className="inline-flex items-center rounded-md border border-plum/30 bg-white px-2 py-0.5 text-xs font-bold text-plum hover:bg-lavender"
      aria-label={`Objective ${id.slice(1)} in the Term Assessment Plan`}
    >
      {id}
    </Link>
  );
}

export function DraftBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-warning/40 bg-warning/10 px-2.5 py-0.5 text-xs font-bold text-warning">
      New draft · approved for review
    </span>
  );
}

export function IdBadge({ id }: { id: string }) {
  return (
    <span className="inline-flex min-w-12 items-center justify-center rounded-lg bg-plum px-2.5 py-1 text-sm font-bold text-white">
      {id}
    </span>
  );
}
