import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { assessmentGrowth, author, beliefs, haikuCloser, journey, philosophyLead } from "@/content/site";
import { PageHeader } from "@/components/entry";
import { asset } from "@/lib/utils";

export const metadata: Metadata = { title: "Introduction" };

// Short labels for the two growth paragraphs (display only; the paragraphs are unchanged).
const growthLabels = ["Rebuilding my Table of Specifications", "Routing with the five rules"];

const toc = [
  { href: "#journey", label: "My teaching journey" },
  { href: "#philosophy", label: "My teaching philosophy" },
  { href: "#assessment", label: "How my understanding of assessment grew" },
];

export default function IntroductionPage() {
  const words = author.name.split(" ");
  const initials = `${words[0][0]}${words[words.length - 1][0]}`;
  return (
    <div>
      <PageHeader eyebrow="A · Introduction" title="Hello, I'm Laydee.">
        {author.program} student · {author.course}
      </PageHeader>

      <div className="grid gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <aside className="fade-in">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <div className="max-w-56 lg:max-w-none">
              {author.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(author.photo)} alt={`Portrait of ${author.name}`} className="aspect-[4/5] w-full rounded-2xl object-cover object-[center_30%] shadow-soft" />
              ) : (
                <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-line bg-lavender-soft text-plum" role="img" aria-label="Photo placeholder">
                  <span aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-accent/20" />
                  <span className="font-serif text-6xl italic">{initials}</span>
                  <span className="mt-3 rounded-md border border-warning/35 bg-white px-2 py-0.5 text-xs font-semibold text-warning">Photo to be added</span>
                </div>
              )}
            </div>
            <p className="mt-4 font-serif text-xl text-plum">{author.name}</p>
            <p className="text-[0.9375rem] text-ink-muted">{author.program}</p>
            <nav aria-label="In this section" className="no-print mt-8 hidden border-t border-line pt-5 lg:block">
              <p className="eyebrow mb-2 text-ink-muted">In this section</p>
              <ul className="space-y-1 text-[0.9375rem]">
                {toc.map((t) => (
                  <li key={t.href}><a href={t.href} className="block rounded-md py-1 text-ink-muted transition-colors hover:text-plum">{t.label}</a></li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        <div className="min-w-0 space-y-20">
          {/* Journey */}
          <section id="journey" aria-labelledby="journey-h" className="scroll-mt-28">
            <p className="eyebrow">01 · Journey</p>
            <h2 id="journey-h" className="mt-3 text-[2.25rem] sm:text-[2.625rem]">My teaching journey</h2>
            <div className="mt-6 max-w-prose space-y-5">
              {journey.map((p, i) => (
                <p key={p} className={i === 0 ? "font-serif text-[1.3125rem] leading-[1.65] text-ink first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-serif first-letter:text-[3.6rem] first-letter:leading-[0.85] first-letter:text-accent" : "text-lg"}>
                  {p}
                </p>
              ))}
            </div>
          </section>

          {/* Philosophy */}
          <section id="philosophy" aria-labelledby="philosophy-h" className="scroll-mt-28">
            <p className="eyebrow">02 · Philosophy</p>
            <h2 id="philosophy-h" className="mt-3 text-[2.25rem] sm:text-[2.625rem]">My teaching philosophy</h2>

            <blockquote className="relative mt-8 max-w-[44rem] border-l-[3px] border-accent pl-6 sm:pl-8">
              <span aria-hidden className="absolute -left-1 -top-8 font-serif text-[5rem] leading-none text-lavender">&ldquo;</span>
              <p className="relative font-serif text-[1.5rem] leading-[1.5] text-plum sm:text-[1.75rem]">{philosophyLead}</p>
            </blockquote>

            <ol className="mt-12 divide-y divide-line border-y border-line">
              {beliefs.map((b) => (
                <li key={b.n} id={`belief-${b.n}`} className="grid scroll-mt-28 gap-3 py-7 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-6">
                  <span aria-hidden className="num font-serif text-5xl leading-none text-accent/70">{String(b.n).padStart(2, "0")}</span>
                  <div>
                    <p className="eyebrow text-ink-muted">Belief {b.n}</p>
                    <h3 className="mt-1.5 text-[1.625rem]">{b.title}</h3>
                    <p className="mt-2 max-w-prose text-lg leading-relaxed">{b.body}</p>
                    <p className="mt-3 text-[0.9375rem] text-ink-muted">
                      <span className="font-semibold text-ink">Where it shows: </span>
                      <Link href={b.href} className="link-ink">{b.shows}</Link>
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <figure className="mt-10 max-w-[44rem] rounded-2xl bg-lavender-soft px-6 py-7 sm:px-9">
              <blockquote className="font-serif text-[1.25rem] italic leading-[1.65] text-plum">{haikuCloser}</blockquote>
            </figure>
          </section>

          {/* Assessment growth, as a progression */}
          <section id="assessment" aria-labelledby="assessment-h" className="scroll-mt-28">
            <p className="eyebrow">03 · Assessment</p>
            <h2 id="assessment-h" className="mt-3 text-[2.25rem] sm:text-[2.625rem]">How my understanding of assessment grew</h2>
            <ol className="relative mt-10 space-y-10 border-l border-accent/30 pl-8 sm:pl-10">
              {assessmentGrowth.map((p, i) => (
                <li key={p} className="relative">
                  <span aria-hidden className="absolute -left-[2.55rem] top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-accent bg-white sm:-left-[3.05rem]">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <p className="eyebrow text-ink-muted">Step {i + 1}</p>
                  <h3 className="mt-1 text-[1.375rem]">{growthLabels[i] ?? ""}</h3>
                  <p className="mt-2 max-w-prose text-lg leading-relaxed">{p}</p>
                </li>
              ))}
              <li className="relative">
                <span aria-hidden className="absolute -left-[2.55rem] top-1 h-5 w-5 rounded-full bg-accent sm:-left-[3.05rem]" />
                <p className="eyebrow text-ink-muted">Now</p>
                <h3 className="mt-1 text-[1.375rem]">This term&rsquo;s plan</h3>
                <Link href="/tap" className="btn btn-primary mt-4 h-12 gap-2 rounded-xl px-5 font-semibold hover:bg-plum">
                  See it in my Term Assessment Plan <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </li>
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
