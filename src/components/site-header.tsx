"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav, type NavItem } from "@/content/site";
import { cn } from "@/lib/utils";

const assessments = nav.filter((n) => n.group === "Assessments");
const before = nav.filter((n) => n.group === "Portfolio" && n.href !== "/");
const after = nav.filter((n) => n.group === "Examination" || n.group === "Records");
const groups = ["Portfolio", "Assessments", "Examination", "Records"] as const;

function useIsActive() {
  const pathname = usePathname();
  return (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
}

function TopLink({ item }: { item: NavItem }) {
  const isActive = useIsActive();
  const active = isActive(item.href);
  const isTap = item.href === "/tap";
  return (
    <li>
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        title={item.short ? item.label : undefined}
        className={cn(
          "relative inline-flex h-10 items-center rounded-lg px-3 text-[0.9375rem] font-medium text-ink/80 transition-colors hover:bg-lavender-soft hover:text-plum",
          "after:absolute after:inset-x-3 after:-bottom-[0.6rem] after:h-0.5 after:rounded-full after:bg-accent after:opacity-0 after:transition-opacity",
          active && "text-plum after:opacity-100",
          isTap && !active && "text-accent",
        )}
      >
        {item.short ?? item.label}
      </Link>
    </li>
  );
}

function AssessmentsMenu() {
  const isActive = useIsActive();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const active = assessments.some((a) => isActive(a.href));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <li ref={ref} className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="assessments-menu"
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        className={cn(
          "relative inline-flex h-10 items-center gap-1 rounded-lg px-3 text-[0.9375rem] font-medium text-ink/80 transition-colors hover:bg-lavender-soft hover:text-plum",
          "after:absolute after:inset-x-3 after:-bottom-[0.6rem] after:h-0.5 after:rounded-full after:bg-accent after:opacity-0 after:transition-opacity",
          active && "text-plum after:opacity-100",
          open && "bg-lavender-soft text-plum",
        )}
      >
        Assessments
        <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <div className={cn("absolute left-0 top-full z-50 pt-2", !open && "hidden")}>
        <ul id="assessments-menu" className="w-80 rounded-xl border border-line bg-white p-2 shadow-lift">
          {assessments.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={cn("flex gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-lavender-soft", isActive(n.href) && "bg-lavender-soft")}
              >
                <span className="mt-0.5 font-mono text-xs font-semibold text-accent">{n.letter}</span>
                <span>
                  <span className="block text-[0.9375rem] font-semibold text-plum">{n.label}</span>
                  <span className="block text-sm leading-snug text-ink-muted">{n.blurb}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isActive = useIsActive();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/75">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-plum focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="mx-auto flex h-[var(--header-h)] max-w-page items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Home: Pernito, EDUC 144 Assessment Portfolio">
          <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full border border-plum/25 bg-white font-serif text-base italic text-plum transition-colors group-hover:border-accent">
            LP
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg text-plum">Pernito</span>
            <span className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">EDUC 144 Portfolio</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {before.map((n) => <TopLink key={n.href} item={n} />)}
            <AssessmentsMenu />
            {after.map((n) => <TopLink key={n.href} item={n} />)}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-white px-3 text-sm font-semibold text-plum lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-line bg-white lg:hidden">
          <div className="mx-auto grid max-w-page gap-6 px-4 py-5 sm:grid-cols-2 sm:px-6">
            {groups.map((g) => (
              <div key={g}>
                <p className="eyebrow mb-1 px-3 text-ink-muted">{g}</p>
                <ul>
                  {nav.filter((n) => n.group === g).map((n) => (
                    <li key={n.href}>
                      <Link
                        href={n.href}
                        aria-current={isActive(n.href) ? "page" : undefined}
                        className={cn(
                          "flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 font-medium text-ink transition-colors hover:bg-lavender-soft",
                          isActive(n.href) && "bg-lavender text-plum",
                        )}
                      >
                        <span className="w-4 font-mono text-xs font-semibold text-accent">{n.letter ?? ""}</span>
                        {n.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
