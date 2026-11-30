import type { Item, Paper, Table } from "@/lib/types";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const letters = "ABCDEFGHIJKL";

function DataTable({ table, caption }: { table: Table; caption?: string }) {
  return (
    <div className="my-3 overflow-x-auto rounded-lg border border-base-300">
      <table className="table table-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-lavender text-plum">
          <tr>{table.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row" className="font-semibold">{c}</th> : <td key={j}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FixNote({ text }: { text: string }) {
  return (
    <p className="mt-2 rounded-md border-l-4 border-accent bg-lavender px-3 py-1.5 text-sm text-plum">
      <span className="font-bold">Approved correction: </span>
      {text}
    </p>
  );
}

function ItemView({ item }: { item: Item }) {
  switch (item.kind) {
    case "mc":
      return (
        <li className="py-2">
          <p><span className="font-bold">{item.n}.</span> {item.stem}</p>
          <ol className="mt-1 grid gap-0.5 pl-6 sm:grid-cols-2">
            {item.options.map((o, i) => <li key={i}><span className="font-semibold">{letters[i]}.</span> {o}</li>)}
          </ol>
          {item.fixed && <FixNote text={item.fixed} />}
        </li>
      );
    case "tf":
    case "completion":
      return <li className="py-1.5"><span className="font-bold">{item.n}.</span> {item.stem}</li>;
    case "open":
      return (
        <li className="py-2">
          <p><span className="font-bold">{item.n}.</span> {item.stem} <span className="text-ink-muted">({item.points} {item.points === 1 ? "point" : "points"})</span></p>
          {item.subparts && <ul className="mt-1 pl-6">{item.subparts.map((s) => <li key={s}>{s}</li>)}</ul>}
          {item.fixed && <FixNote text={item.fixed} />}
        </li>
      );
    case "matching":
      return (
        <li className="py-2">
          <div className="grid gap-4 md:grid-cols-[3fr_2fr]">
            <div>
              <p className="mb-1 font-semibold text-plum">Column A</p>
              <ol className="space-y-1">{item.pairs.map((p) => <li key={p.n}><span className="font-bold">{p.n}.</span> {p.text}</li>)}</ol>
            </div>
            <div>
              <p className="mb-1 font-semibold text-plum">Column B</p>
              <ul className="space-y-1">{item.options.map((o) => <li key={o.letter}><span className="font-bold">{o.letter}.</span> {o.text}</li>)}</ul>
            </div>
          </div>
        </li>
      );
    case "problem":
      return (
        <li className="py-2">
          <p><span className="font-bold">Problem {item.n}. {item.title}</span> {item.stem}</p>
          <ul className="mt-1 pl-6">{item.parts.map((p) => <li key={p}>{p}</li>)}</ul>
        </li>
      );
    case "stimulus":
      return (
        <li className="list-none py-2">
          <p className="font-semibold">{item.title}</p>
          {item.intro && <p>{item.intro}</p>}
          <DataTable table={item.table} caption={item.title} />
          {item.fixed && <FixNote text={item.fixed} />}
        </li>
      );
  }
}

export function PaperSheet({ paper }: { paper: Paper }) {
  return (
    <article className="rounded-2xl border border-base-300 bg-white p-5 shadow-sm sm:p-8" aria-label={paper.title}>
      <header className="mb-6 text-center">
        {paper.header.map((h) => <p key={h} className="text-xs font-semibold tracking-wider text-ink-muted">{h}</p>)}
        <p className="mt-3 font-serif text-xl font-bold text-plum">{paper.title}</p>
        {paper.subtitle && <p className="font-serif text-lg">{paper.subtitle}</p>}
        <p className="mt-2 text-sm text-ink-muted">Name · Grade &amp; Section · Date · Score: ____ / {paper.totalPoints}</p>
      </header>
      {paper.generalDirections && <p className="mb-4"><span className="font-bold">General directions:</span> {paper.generalDirections}</p>}
      {paper.link && (
        <p className="mb-4">
          <a href={paper.link.href} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">{paper.link.label} ↗</a>
        </p>
      )}
      {paper.parts.map((part) => (
        <section key={part.title} className="mt-6">
          <h4 className="font-sans text-base font-bold text-plum">{part.title}</h4>
          <p className="mb-2"><span className="font-semibold">Directions:</span> {part.directions}</p>
          <ol className="list-none divide-y divide-base-200">
            {part.items.map((it, i) => <ItemView key={i} item={it} />)}
          </ol>
        </section>
      ))}
      {paper.preparedBy && <p className="mt-8 text-right text-sm">Prepared by: <span className="font-semibold">{paper.preparedBy}</span></p>}
    </article>
  );
}

export function AnswerKey({ paper }: { paper: Paper }) {
  const objective = paper.parts.flatMap((p) => p.items).filter((i) => i.kind === "mc" || i.kind === "tf" || i.kind === "completion");
  const matching = paper.parts.flatMap((p) => p.items).filter((i) => i.kind === "matching");
  const open = paper.parts.flatMap((p) => p.items).filter((i) => i.kind === "open");
  const problems = paper.parts.flatMap((p) => p.items).filter((i) => i.kind === "problem");
  return (
    <div className="space-y-5">
      {objective.length > 0 && (
        <div>
          <p className="mb-2 font-semibold text-plum">Key</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4 lg:grid-cols-5">
            {objective.map((i) => "answer" in i && "n" in i && <li key={i.n}><span className="font-bold">{i.n}.</span> {i.answer}</li>)}
          </ul>
        </div>
      )}
      {matching.map((m, k) => m.kind === "matching" && (
        <div key={k}>
          <p className="mb-2 font-semibold text-plum">Matching</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4 lg:grid-cols-5">
            {m.pairs.map((p) => <li key={p.n}><span className="font-bold">{p.n}.</span> {p.answer}</li>)}
          </ul>
          {m.unused && <p className="mt-1 text-sm text-ink-muted">Unused letters: {m.unused}</p>}
        </div>
      ))}
      {problems.length > 0 && (
        <div className="overflow-x-auto">
          <table className="table table-sm">
            <thead className="bg-lavender text-plum"><tr><th scope="col">Problem</th><th scope="col">Solution</th><th scope="col">Answer</th></tr></thead>
            <tbody>
              {problems.map((p) => p.kind === "problem" && (
                <tr key={p.n}><th scope="row">{p.n}</th><td>{p.solution.map((s) => <div key={s}>{s}</div>)}</td><td>{p.answers.map((s) => <div key={s}>{s}</div>)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {open.map((o) => o.kind === "open" && (
        <div key={o.n}>
          <p className="mb-1 font-semibold text-plum">{o.guideTitle ?? `Item ${o.n} – scoring guide`}</p>
          <div className="overflow-x-auto rounded-lg border border-base-300">
            <table className="table table-sm">
              <thead className="bg-lavender text-plum"><tr><th scope="col" className="w-24">Score</th><th scope="col">Criteria</th></tr></thead>
              <tbody>{o.guide.map((g, i) => <tr key={i}><th scope="row">{g.score}</th><td>{g.criteria}</td></tr>)}</tbody>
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
      <Accordion type="single" collapsible className="mt-4 rounded-2xl border border-base-300 bg-base-200 px-5">
        <AccordionItem value="key" className="border-none">
          <AccordionTrigger>Answer key and scoring guides</AccordionTrigger>
          <AccordionContent><AnswerKey paper={paper} /></AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
