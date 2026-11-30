"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/content/site";
import { cn } from "@/lib/utils";

const top = nav.filter((n) => !("group" in n));
const assessments = nav.filter((n) => "group" in n);

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const inAssessments = assessments.some((a) => isActive(a.href));

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-white/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-plum focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="font-serif text-lg font-bold text-plum">
          Pernito <span className="font-sans text-sm font-semibold text-ink-muted">· EDUC 144 Portfolio</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm font-semibold">
            {top.slice(0, 3).map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className={cn("rounded-lg px-3 py-2 hover:bg-lavender", isActive(n.href) && "bg-lavender text-plum")}>
                  {n.label === "Term Assessment Plan" ? "TAP" : n.label}
                </Link>
              </li>
            ))}
            <li className="dropdown dropdown-hover dropdown-bottom">
              <button type="button" tabIndex={0} aria-haspopup="true" className={cn("rounded-lg px-3 py-2 hover:bg-lavender", inAssessments && "bg-lavender text-plum")}>
                Assessments ▾
              </button>
              <ul tabIndex={0} className="dropdown-content menu z-50 w-60 rounded-box border border-base-300 bg-white p-2 shadow-lg">
                {assessments.map((n) => (
                  <li key={n.href}><Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>{n.label}</Link></li>
                ))}
              </ul>
            </li>
            {top.slice(3).map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className={cn("rounded-lg px-3 py-2 hover:bg-lavender", isActive(n.href) && "bg-lavender text-plum")}>
                  {n.label === "Table of Specifications" ? "TOS" : n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button type="button" className="btn btn-ghost btn-square lg:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-base-300 bg-white lg:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className={cn("block rounded-lg px-3 py-2.5 font-semibold hover:bg-lavender", "group" in n && "pl-7 font-medium", isActive(n.href) && "bg-lavender text-plum")}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
