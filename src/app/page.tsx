import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { author, hero, heroHeadline, nav, portfolio } from "@/content/site";
import { objectives, tap, weights } from "@/content/plan";
import { entries } from "@/content/entries";
import { RouteChip, routeMeta } from "@/components/chips";
import { cn } from "@/lib/utils";

export default function Home() {
  const counts = [
    { n: new Set(objectives.map((o) => o.code)).size, label: "learning competencies" },
    { n: objectives.length, label: "objectives mapped in the TAP" },
    { n: entries.length, label: "assessment entries with reflections" },
  ];
  const sections = nav.filter((n) => n.letter);
  const obj = (id: string) => objectives.find((o) => o.id === id)!;
  const weekGroups = tap.reduce<{ weeks: string; dates: string; ids: string[] }[]>((acc, r) => {
    const last = acc[acc.length - 1];
    if (last && last.weeks === r.weeks) last.ids.push(r.objectiveId);
    else acc.push({ weeks: r.weeks, dates: r.dates, ids: [r.objectiveId] });
    return acc;
  }, []);

  return (
    <div>
      {/* Hero */}
      <section aria-labelledby="hero-h" className="relative isolate">
        <div aria-hidden className="pointer-events-none absolute -right-8 -top-24 -z-10 hidden h-[26rem] w-[26rem] rounded-full bg-lavender/60 blur-3xl lg:block" />
        <div aria-hidden className="pointer-events-none absolute -left-10 top-40 -z-10 hidden h-40 w-40 rounded-full border border-accent/15 lg:block" />

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="fade-in pt-2 lg:pt-8">
            <p className="eyebrow">{author.course}</p>
            <h1 id="hero-h" className="mt-5 text-[2.875rem] leading-[1.02] sm:text-6xl lg:text-[4.5rem]">
              {heroHeadline.before} <em className="font-serif italic text-accent">{heroHeadline.emphasis}</em> {heroHeadline.after}
            </h1>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem] font-medium text-plum">
              <span>{portfolio.title}</span>
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent/50" />
              <span>{portfolio.subject}</span>
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent/50" />
              <span>{portfolio.term}</span>
            </p>
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-ink-muted">{hero}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/tap" className="btn btn-primary h-12 gap-2 rounded-xl px-6 text-base font-semibold shadow-soft hover:bg-plum hover:shadow-lift">
                Open the Term Assessment Plan <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <Link href="#contents" className="btn h-12 gap-2 rounded-xl border-line bg-white px-6 text-base font-semibold text-plum hover:border-accent/50 hover:bg-lavender-soft">
                Explore the portfolio <ArrowDown aria-hidden className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-5 text-[0.9375rem] text-ink-muted">
              New here? <Link href="/introduction" className="link-ink">Meet the author</Link> first.
            </p>
          </div>

          {/* A small map of the TAP: the hub of the portfolio */}
          <aside aria-labelledby="map-h" className="fade-in relative rounded-2xl border border-line bg-white p-5 shadow-lift [animation-delay:120ms] sm:p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id="map-h" className="text-xl">The term at a glance</h2>
              <Link href="/tap" className="link-ink text-sm">Full TAP</Link>
            </div>
            <p className="mt-1 text-sm text-ink-muted">{tap.length} objectives in teaching order, each routed to one summative component.</p>
            <ol className="mt-4 space-y-4">
              {weekGroups.map((g) => (
                <li key={g.weeks + g.ids[0]}>
                  <p className="flex items-baseline gap-2 border-b border-line pb-1">
                    <span className="font-serif text-[0.9375rem] text-plum">{g.weeks}</span>
                    <span className="font-mono text-[0.6875rem] text-ink-muted">{g.dates}</span>
                  </p>
                  <ul className="mt-1">
                    {g.ids.map((id) => {
                      const o = obj(id);
                      return (
                        <li key={id}>
                          <Link href={`/tap#row-${id}`} className="group -mx-2 flex min-h-10 items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-lavender-soft">
                            <span aria-hidden className={cn("h-6 w-1 shrink-0 rounded-full", routeMeta[o.route].dot)} />
                            <span className="w-7 shrink-0 text-sm font-semibold text-plum">{id}</span>
                            <span className="min-w-0 flex-1 truncate text-sm text-ink group-hover:text-plum">{o.outcome}</span>
                            <RouteChip route={o.route} short />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        {/* Numbers */}
        <dl className="mt-16 grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {counts.map((c) => (
            <div key={c.label} className="flex items-baseline gap-4 px-1 py-5 sm:px-6 sm:first:pl-0">
              <dd className="num font-serif text-5xl text-plum">{c.n}</dd>
              <dt className="text-[0.9375rem] leading-snug text-ink-muted">{c.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* How to read */}
      <section aria-labelledby="how" className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="eyebrow">How to read this portfolio</p>
          <h2 id="how" className="mt-3 text-[2.25rem]">The TAP is the table of contents.</h2>
        </div>
        <div>
          <p className="max-w-prose text-lg leading-relaxed">
            Each of the <Link href="/tap" className="link-ink">Term Assessment Plan</Link>&rsquo;s {tap.length} rows is one objective in teaching order. Click a task in any row to open its full entry, and every entry links back to its row and to its output in the Appendix.
          </p>
          <ul className="mt-7 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {(["Formative", "WW", "PT", "EX"] as const).map((r) => (
              <li key={r} className="border-t border-line pt-4">
                <RouteChip route={r} />
                <p className="mt-2 text-sm text-ink-muted">
                  {r === "Formative" ? "Not used in grade computation" : `${weights.find((w) => w.key === r)!.weight}% of the term grade`}
                  {" · "}
                  <span className="font-medium text-ink">{entries.filter((e) => e.component === r).map((e) => e.id).join(", ")}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contents */}
      <section id="contents" aria-labelledby="contents-h" className="mt-20 scroll-mt-28">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
          <div>
            <p className="eyebrow">Contents</p>
            <h2 id="contents-h" className="mt-3 text-[2.25rem]">Sections A to J</h2>
          </div>
        </div>
        <ol className="grid gap-x-10 md:grid-cols-2">
          {sections.map((s) => (
            <li key={s.href} className="border-b border-line">
              <Link href={s.href} className="group flex min-h-16 items-start gap-5 py-5 transition-colors">
                <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-md border border-accent/30 bg-white font-mono text-sm font-semibold text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  {s.letter}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-[1.375rem] leading-snug text-plum group-hover:text-accent">{s.label}</span>
                  <span className="mt-0.5 block text-[0.9375rem] text-ink-muted">{s.blurb}</span>
                </span>
                <ArrowRight aria-hidden className="mt-2 h-4 w-4 shrink-0 text-accent opacity-0 transition-[opacity,transform] group-hover:translate-x-1 group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
