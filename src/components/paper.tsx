import { ArrowUpRight } from "lucide-react";
import type { Item, Paper, Table } from "@/lib/types";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const letters = "ABCDEFGHIJKL";

function DataTable({ table, caption }: { table: Table; caption?: string }) {
  return (
    <div className="table-scroll my-3">
      <table className="table-academic">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>{table.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FixNote({ text }: { text: string }) {
  return (
    <p className="mt-2.5 rounded-md border-l-[3px] border-accent bg-lavender-soft px-3 py-2 font-sans text-sm text-plum">
      <span className="font-semibold">Approved correction: </span>
      {text}
    </p>
  );
}

/* Hanging-number layout shared by numbered items. */
function Numbered({ n, children }: { n: number | string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2">
      <span className="num pt-px text-right font-mono text-[0.9375rem] font-semibold text-plum">{n}.</span>
      <div>{children}</div>
    </div>
  );
}

function ItemView({ item }: { item: Item }) {
  switch (item.kind) {
    case "mc":
      return (
        <li className="py-3.5">
          <Numbered n={item.n}>
            <p>{item.stem}</p>
            <ol className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {item.options.map((o, i) => (
                <li key={i} className="flex gap-2">
                  <span className="font-mono text-sm font-semibold text-ink-muted">{letters[i]}.</span>
                  <span>{o}</span>
                </li>
              ))}
            </ol>
            {item.fixed && <FixNote text={item.fixed} />}
          </Numbered>
        </li>
      );
    case "tf":
    case "completion":
      return <li className="py-2.5"><Numbered n={item.n}><p>{item.stem}</p></Numbered></li>;
    case "open":
      return (
        <li className="py-3.5">
          <Numbered n={item.n}>
            <p>{item.stem} <span className="whitespace-nowrap font-sans text-sm text-ink-muted">({item.points} {item.points === 1 ? "point" : "points"})</span></p>
            {item.subparts && <ul className="mt-1.5 space-y-0.5 pl-4">{item.subparts.map((s) => <li key={s}>{s}</li>)}</ul>}
            {item.fixed && <FixNote text={item.fixed} />}
          </Numbered>
        </li>
      );
    case "matching":
      return (
        <li className="py-3.5">
          <div className="grid gap-6 md:grid-cols-[3fr_2fr]">
            <div>
              <p className="mb-2 font-sans text-sm font-semibold uppercase tracking-wider text-plum">Column A</p>
              <ol className="space-y-1.5">{item.pairs.map((p) => <li key={p.n}><Numbered n={p.n}>{p.text}</Numbered></li>)}</ol>
            </div>
            <div className="rounded-lg bg-paper p-4">
              <p className="mb-2 font-sans text-sm font-semibold uppercase tracking-wider text-plum">Column B</p>
              <ul className="space-y-1.5">{item.options.map((o) => <li key={o.letter} className="flex gap-2"><span className="font-mono text-sm font-semibold text-ink-muted">{o.letter}.</span><span>{o.text}</span></li>)}</ul>
            </div>
          </div>
        </li>
      );
    case "problem":
      return (
        <li className="py-3.5">
          <Numbered n={item.n}>
            <p><span className="font-semibold text-plum">Problem {item.n}. {item.title}</span> {item.stem}</p>
            <ul className="mt-1.5 space-y-0.5 pl-4">{item.parts.map((p) => <li key={p}>{p}</li>)}</ul>
          </Numbered>
        </li>
      );
    case "stimulus":
      return (
        <li className="list-none py-3.5">
          <p className="font-semibold text-plum">{item.title}</p>
          {item.intro && <p className="mt-1">{item.intro}</p>}
          <div className="font-sans"><DataTable table={item.table} caption={item.title} /></div>
          {item.fixed && <FixNote text={item.fixed} />}
        </li>
      );
  }
}

/* The paper itself: a centred, document-like sheet. */
export function PaperSheet({ paper }: { paper: Paper }) {
  return (
    <article className="mx-auto max-w-[54rem] rounded-xl border border-line bg-white px-5 py-8 shadow-soft sm:px-12 sm:py-12" aria-label={paper.title}>
      <header className="mb-8 border-b-2 border-double border-plum/25 pb-6 text-center">
        {paper.header.map((h) => <p key={h} className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">{h}</p>)}
        <p className="mt-4 font-serif text-[1.75rem] leading-tight text-plum">{paper.title}</p>
        {paper.subtitle && <p className="mt-1 font-serif text-lg italic text-ink-muted">{paper.subtitle}</p>}
        <dl className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 text-left text-sm sm:grid-cols-4">
          {["Name", "Grade & Section", "Date"].map((f) => (
            <div key={f} className="border-b border-ink/30 pb-1">
              <dt className="text-xs text-ink-muted">{f}</dt>
              <dd aria-hidden className="h-4" />
            </div>
          ))}
          <div className="border-b border-ink/30 pb-1">
            <dt className="text-xs text-ink-muted">Score</dt>
            <dd className="num text-right font-mono text-sm">____ / {paper.totalPoints}</dd>
          </div>
        </dl>
      </header>

      {paper.generalDirections && (
        <p className="mb-6 rounded-lg bg-paper px-4 py-3"><span className="font-semibold text-plum">General directions:</span> {paper.generalDirections}</p>
      )}
      {paper.link && (
        <p className="mb-6">
          <a href={paper.link.href} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm h-10 gap-1.5 px-4 text-sm">
            {paper.link.label} <ArrowUpRight aria-hidden className="h-4 w-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </p>
      )}

      <div className="font-serif text-[1.0625rem] leading-relaxed">
        {paper.parts.map((part) => (
          <section key={part.title} className="mt-10 first:mt-0">
            <h4 className="flex items-baseline gap-3 border-b border-line pb-2 font-sans text-base font-bold uppercase tracking-wide text-plum">
              {part.title}
            </h4>
            <p className="mt-3 font-sans text-[0.9375rem] text-ink"><span className="font-semibold">Directions:</span> {part.directions}</p>
            <ol className="mt-2 list-none divide-y divide-line/70">
              {part.items.map((it, i) => <ItemView key={i} item={it} />)}
            </ol>
          </section>
        ))}
      </div>
      {paper.preparedBy && <p className="mt-10 border-t border-line pt-4 text-right text-sm text-ink-muted">Prepared by: <span className="font-semibold text-ink">{paper.preparedBy}</span></p>}
    </article>
  );
}

export function AnswerKey({ paper }: { paper: Paper }) {
  const all = paper.parts.flatMap((p) => p.items);
  const objective = all.filter((i) => i.kind === "mc" || i.kind === "tf" || i.kind === "completion");
  const matching = all.filter((i) => i.kind === "matching");
  const open = all.filter((i) => i.kind === "open");
  const problems = all.filter((i) => i.kind === "problem");
  return (
    <div className="space-y-8">
      {objective.length > 0 && (
        <div>
          <p className="eyebrow mb-3">Key</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 sm:grid-cols-4 lg:grid-cols-5">
            {objective.map((i) => "answer" in i && "n" in i && (
              <li key={i.n} className="flex gap-2 border-b border-line/70 pb-1">
                <span className="num w-7 text-right font-mono text-sm font-semibold text-plum">{i.n}.</span>
                <span>{i.answer}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {matching.map((m, k) => m.kind === "matching" && (
        <div key={k}>
          <p className="eyebrow mb-3">Matching</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 sm:grid-cols-4 lg:grid-cols-5">
            {m.pairs.map((p) => (
              <li key={p.n} className="flex gap-2 border-b border-line/70 pb-1">
                <span className="num w-7 text-right font-mono text-sm font-semibold text-plum">{p.n}.</span>
                <span>{p.answer}</span>
              </li>
            ))}
          </ul>
          {m.unused && <p className="mt-2 text-sm text-ink-muted">Unused letters: {m.unused}</p>}
        </div>
      ))}
      {problems.length > 0 && (
        <div className="table-scroll">
          <table className="table-academic">
            <thead><tr><th scope="col">Problem</th><th scope="col">Solution</th><th scope="col">Answer</th></tr></thead>
            <tbody>
              {problems.map((p) => p.kind === "problem" && (
                <tr key={p.n}><th scope="row" className="num font-mono">{p.n}</th><td>{p.solution.map((s) => <div key={s}>{s}</div>)}</td><td>{p.answers.map((s) => <div key={s}>{s}</div>)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {open.map((o) => o.kind === "open" && (
        <div key={o.n}>
          <p className="mb-2 font-semibold text-plum">{o.guideTitle ?? `Item ${o.n} – scoring guide`}</p>
          <div className="table-scroll">
            <table className="table-academic">
              <thead><tr><th scope="col" className="w-28">Score</th><th scope="col">Criteria</th></tr></thead>
              <tbody>{o.guide.map((g, i) => <tr key={i}><th scope="row" className="num">{g.score}</th><td>{g.criteria}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PaperWithKey({ paper }: { paper: Paper }) {
  return (
    <div>
      <PaperSheet paper={paper} />
      <Accordion type="single" collapsible className="mx-auto mt-5 max-w-[54rem] rounded-xl border border-line bg-paper px-5 sm:px-6">
        <AccordionItem value="key" className="border-none">
          <AccordionTrigger>Answer key and scoring guides</AccordionTrigger>
          <AccordionContent><AnswerKey paper={paper} /></AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
