import Link from "next/link";
import type { Entry } from "@/lib/types";
import { IdBadge, RouteChip } from "@/components/chips";
import { cn } from "@/lib/utils";

/* Page header: section letter, serif title, lead paragraph, thin rule. */
export function PageHeader({ eyebrow, title, children, aside }: { eyebrow: string; title: string; children?: React.ReactNode; aside?: React.ReactNode }) {
  const [letter, ...rest] = eyebrow.split(" · ");
  const hasLetter = rest.length > 0 && letter.length === 1;
  return (
    <header className="fade-in mb-12 border-b border-line pb-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <p className="eyebrow flex items-center gap-3">
            {hasLetter && (
              <span className="grid h-6 w-6 place-items-center rounded border border-accent/40 bg-white text-[0.6875rem] text-accent">{letter}</span>
            )}
            <span>{hasLetter ? rest.join(" · ") : eyebrow}</span>
          </p>
          <h1 className="mt-4 text-[2.5rem] sm:text-5xl lg:text-[3.5rem]">{title}</h1>
          {children && <div className="mt-5 max-w-prose text-lg leading-relaxed text-ink-muted [&_strong]:text-plum">{children}</div>}
        </div>
        {aside && <div className="lg:max-w-sm">{aside}</div>}
      </div>
    </header>
  );
}

/* Small section label + serif heading, used inside pages. */
export function SectionHeading({ id, label, title, children, className }: { id: string; label?: string; title: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("mb-6", className)}>
      {label && <p className="eyebrow mb-2">{label}</p>}
      <h2 id={id} className="text-3xl sm:text-[2.125rem]">{title}</h2>
      {children && <div className="mt-3 max-w-prose text-ink-muted">{children}</div>}
    </div>
  );
}

/* "On this page" index for gallery pages: one row per entry. */
export function EntryIndex({ entries, label = "On this page" }: { entries: Entry[]; label?: string }) {
  return (
    <nav aria-label={label} className="no-print mb-12">
      <p className="eyebrow mb-3 text-ink-muted">{label}</p>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((e) => (
          <li key={e.id}>
            <Link
              href={`#${e.id}`}
              className="group flex h-full items-start gap-3 rounded-xl border border-line bg-white p-3.5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-px hover:border-accent/50 hover:shadow-soft"
            >
              <IdBadge id={e.id} size="sm" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-snug text-plum group-hover:underline group-hover:decoration-accent/40 group-hover:underline-offset-4">{e.title}</span>
                <span className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
                  <RouteChip route={e.component} short />
                  <span className="text-xs font-medium">{e.objectiveIds.join(" · ")}</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* Quiet callout for notes (e.g., sources, approved corrections). */
export function Note({ children, tone = "plain", className }: { children: React.ReactNode; tone?: "plain" | "warn"; className?: string }) {
  return (
    <p
      className={cn(
        "rounded-lg border-l-[3px] px-4 py-2.5 text-[0.9375rem] leading-relaxed",
        tone === "warn" ? "border-warning bg-warning/[0.06] text-ink" : "border-accent/50 bg-lavender-soft text-ink-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}
