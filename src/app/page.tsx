import Link from "next/link";
import { author, hero, portfolio } from "@/content/site";
import { objectives, tap } from "@/content/plan";
import { entries } from "@/content/entries";
import { RouteChip } from "@/components/chips";

export default function Home() {
  const counts = {
    competencies: new Set(objectives.map((o) => o.code)).size,
    objectives: objectives.length,
    entries: entries.length,
  };
  const sections = [
    { href: "/introduction", label: "Introduction", text: "My journey, my philosophy and how my view of assessment grew." },
    { href: "/quizzes", label: "Quizzes", text: "Two ungraded checks for understanding." },
    { href: "/assignments", label: "Assignments & Exercises", text: "Three graded written works." },
    { href: "/exit-tickets", label: "Exit Tickets", text: "My haiku, plus six short checks with planned decisions." },
    { href: "/performance-task", label: "Performance Tasks", text: "Two authentic tasks with analytic rubrics." },
    { href: "/tos", label: "Table of Specifications", text: "The blueprint for the term exam." },
    { href: "/mock-exam", label: "Mock Exam", text: "40 items, 50 points, with key and scoring guides." },
    { href: "/appendix", label: "Appendix", text: "Every output, labelled to its TAP entry." },
  ];
  return (
    <div>
      <section className="fade-in grid items-center gap-10 rounded-3xl bg-gradient-to-br from-plum to-accent px-6 py-12 text-white shadow-lg sm:px-12 sm:py-16 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">{author.course}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">{portfolio.title}</h1>
          <p className="mt-2 font-serif text-xl text-white/90">{portfolio.subject} · {portfolio.term}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/95">{hero}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tap" className="btn btn-lg border-none bg-white text-plum hover:bg-lavender">Open the Term Assessment Plan →</Link>
            <Link href="/introduction" className="btn btn-lg btn-ghost border border-white/40 text-white hover:bg-white/10">Meet the author</Link>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1">
          {[
            [counts.competencies, "learning competencies"],
            [counts.objectives, "objectives mapped in the TAP"],
            [counts.entries, "assessment entries with reflections"],
          ].map(([n, l]) => (
            <div key={l as string} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
              <dt className="text-sm text-white/80">{l}</dt>
              <dd className="font-serif text-3xl font-bold">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="how" className="mt-14">
        <h2 id="how" className="text-3xl font-bold text-plum">How to read this portfolio</h2>
        <p className="mt-3 max-w-3xl text-lg">
          The <Link href="/tap" className="link link-primary font-semibold">Term Assessment Plan</Link> is the table of contents. Each of its {tap.length} rows is one objective in teaching order. Click a task in any row to open its full entry, and every entry links back to its row and to its output in the Appendix.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold">Route labels:</span>
          <RouteChip route="Formative" /> <RouteChip route="WW" /> <RouteChip route="PT" /> <RouteChip route="EX" />
        </div>
      </section>

      <section aria-labelledby="sections" className="mt-12">
        <h2 id="sections" className="sr-only">Sections</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="block h-full rounded-2xl border border-base-300 bg-white p-5 transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md">
                <p className="font-serif text-lg font-bold text-plum">{s.label}</p>
                <p className="mt-1 text-sm text-ink-muted">{s.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
