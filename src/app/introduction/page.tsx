import Link from "next/link";
import type { Metadata } from "next";
import { assessmentGrowth, author, beliefs, haikuCloser, journey, philosophyLead } from "@/content/site";
import { PageHeader } from "@/components/entry";
import { asset } from "@/lib/utils";

export const metadata: Metadata = { title: "Introduction" };

export default function IntroductionPage() {
  const words = author.name.split(" ");
  const initials = `${words[0][0]}${words[words.length - 1][0]}`;
  return (
    <div>
      <PageHeader eyebrow="A · Introduction" title="Hello, I'm Laydee.">
        {author.program} student · {author.course}
      </PageHeader>

      <div className="grid gap-10 lg:grid-cols-[18rem_1fr]">
        <aside className="fade-in">
          {author.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(author.photo)} alt={`Portrait of ${author.name}`} className="aspect-[4/5] w-full rounded-3xl object-cover shadow-md" />
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-lavender to-white text-plum shadow-inner ring-1 ring-plum/20" role="img" aria-label="Photo placeholder">
              <span className="font-serif text-6xl font-bold">{initials}</span>
              <span className="mt-3 rounded-full bg-warning/10 px-3 py-1 text-xs font-bold text-warning">Photo to be added</span>
            </div>
          )}
          <p className="mt-4 text-center font-serif text-lg font-bold">{author.name}</p>
          <p className="text-center text-ink-muted">{author.program}</p>
        </aside>

        <div className="space-y-12">
          <section id="journey" aria-labelledby="journey-h" className="scroll-mt-24">
            <h2 id="journey-h" className="text-3xl font-bold text-plum">My teaching journey</h2>
            {journey.map((p) => <p key={p} className="mt-3 text-lg">{p}</p>)}
          </section>

          <section id="philosophy" aria-labelledby="philosophy-h" className="scroll-mt-24">
            <h2 id="philosophy-h" className="text-3xl font-bold text-plum">My teaching philosophy</h2>
            <p className="mt-3 text-lg">{philosophyLead}</p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {beliefs.map((b) => (
                <li key={b.n} id={`belief-${b.n}`} className="scroll-mt-24 rounded-2xl border border-base-300 bg-white p-5">
                  <p className="text-sm font-bold text-accent">Belief {b.n}</p>
                  <p className="mt-1 font-serif text-xl font-bold text-plum">{b.title}</p>
                  <p className="mt-2">{b.body}</p>
                  <p className="mt-3 text-sm">
                    <span className="font-semibold">Where it shows: </span>
                    <Link href={b.href} className="link link-primary">{b.shows}</Link>
                  </p>
                </li>
              ))}
            </ol>
            <blockquote className="mt-6 rounded-2xl border-l-4 border-accent bg-lavender p-5 font-serif text-lg italic text-plum">{haikuCloser}</blockquote>
          </section>

          <section id="assessment" aria-labelledby="assessment-h" className="scroll-mt-24">
            <h2 id="assessment-h" className="text-3xl font-bold text-plum">How my understanding of assessment grew</h2>
            {assessmentGrowth.map((p) => <p key={p} className="mt-3 text-lg">{p}</p>)}
            <Link href="/tap" className="btn btn-primary mt-6">See it in my Term Assessment Plan →</Link>
          </section>
        </div>
      </div>
    </div>
  );
}
