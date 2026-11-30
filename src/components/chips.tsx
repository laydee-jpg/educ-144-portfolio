import Link from "next/link";
import { ArrowRight, CircleDashed, ClipboardCheck, Hammer, PenLine, Repeat, RotateCcw, Users, type LucideIcon } from "lucide-react";
import type { Component } from "@/lib/types";
import { cn } from "@/lib/utils";

/* Route labels. Each route has a colour, an icon and a code, so colour is never the only cue. */

export const routeMeta: Record<Component, { code: string; label: string; long: string; icon: LucideIcon; text: string; tint: string; dot: string }> = {
  EX: { code: "EX", label: "Examination", long: "EX · Examination", icon: ClipboardCheck, text: "text-route-ex", tint: "bg-route-ex/[0.07] border-route-ex/30", dot: "bg-route-ex" },
  WW: { code: "WW", label: "Written Work", long: "WW · Written Work", icon: PenLine, text: "text-route-ww", tint: "bg-route-ww/[0.07] border-route-ww/30", dot: "bg-route-ww" },
  PT: { code: "PT", label: "Performance Task", long: "PT · Performance Task", icon: Hammer, text: "text-route-pt", tint: "bg-route-pt/[0.07] border-route-pt/30", dot: "bg-route-pt" },
  Formative: { code: "FA", label: "Formative", long: "Formative · UNGRADED", icon: CircleDashed, text: "text-route-fa", tint: "bg-white border-dashed border-route-fa/45", dot: "bg-route-fa" },
};

export function RouteChip({ route, short = false, className }: { route: Component; short?: boolean; className?: string }) {
  const m = routeMeta[route];
  const Icon = m.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-[0.8125rem] font-semibold leading-5",
        m.tint, m.text, className,
      )}
    >
      <Icon aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} />
      {short ? (route === "Formative" ? "UNGRADED" : <span className="font-mono text-xs">{route}</span>) : (
        route === "Formative" ? <>Formative <span className="font-mono text-[0.6875rem] tracking-wider">· UNGRADED</span></> : <><span className="font-mono text-xs">{m.code}</span><span className="font-medium">· {m.label}</span></>
      )}
    </span>
  );
}

export function ObjectiveChip({ id }: { id: string }) {
  return (
    <Link
      href={`/tap#row-${id}`}
      className="inline-flex min-h-7 items-center rounded-md border border-plum/25 bg-white px-2 text-[0.8125rem] font-semibold text-plum transition-colors hover:border-accent hover:bg-lavender-soft"
      aria-label={`Objective ${id.slice(1)} in the Term Assessment Plan`}
    >
      {id}
    </Link>
  );
}

export function DraftBadge() {
  return (
    <span className="inline-flex items-center rounded-md border border-warning/35 bg-warning/[0.07] px-2 py-0.5 text-[0.8125rem] font-semibold text-warning">
      New draft · approved for review
    </span>
  );
}

export function IdBadge({ id, size = "md" }: { id: string; size?: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-md bg-plum font-semibold tracking-wide num text-white",
        size === "md" ? "min-w-12 px-2.5 py-1 text-sm" : "min-w-9 px-1.5 py-0.5 text-[0.6875rem]",
      )}
    >
      {id}
    </span>
  );
}

/* Instructional decisions for exit tickets: icon + word + colour. */

export type DecisionKind = "Move on" | "Regroup" | "Reteach" | "Additional practice";

export const decisionMeta: Record<DecisionKind, { icon: LucideIcon; text: string; tint: string; bar: string; meaning: string }> = {
  "Move on": { icon: ArrowRight, text: "text-decide-move", tint: "bg-decide-move/[0.08] border-decide-move/30", bar: "bg-decide-move", meaning: "Evidence shows the class is ready for the next lesson." },
  Regroup: { icon: Users, text: "text-decide-regroup", tint: "bg-decide-regroup/[0.08] border-decide-regroup/30", bar: "bg-decide-regroup", meaning: "A small group needs a targeted activity while the rest continue." },
  Reteach: { icon: RotateCcw, text: "text-decide-reteach", tint: "bg-decide-reteach/[0.08] border-decide-reteach/30", bar: "bg-decide-reteach", meaning: "Too few learners met the target, so I teach it again a new way." },
  "Additional practice": { icon: Repeat, text: "text-decide-practice", tint: "bg-decide-practice/[0.08] border-decide-practice/30", bar: "bg-decide-practice", meaning: "The idea is mostly there; a few learners need more practice." },
};

export function DecisionBadge({ decision, className }: { decision: DecisionKind; className?: string }) {
  const m = decisionMeta[decision];
  const Icon = m.icon;
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-[0.75rem] font-semibold uppercase tracking-wider", m.tint, m.text, className)}>
      <Icon aria-hidden className="h-3.5 w-3.5" strokeWidth={2.5} />
      {decision}
    </span>
  );
}
