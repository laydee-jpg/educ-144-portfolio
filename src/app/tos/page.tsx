import type { Metadata } from "next";
import Link from "next/link";
import { entryById } from "@/content/entries";
import { tosAllocation, tosByType, tosDecisions, tosNote, tosRows, tosTotal } from "@/content/tos";
import { EntrySection, PageHeader } from "@/components/entry";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Table of Specifications" };

function SubHeading({ children, n }: { children: React.ReactNode; n?: string }) {
  return (
    <h3 className="flex items-baseline gap-3 text-[1.5rem]">
      {n && <span className="font-mono text-sm text-accent">{n}</span>}
      {children}
    </h3>
  );
}

const numCell = "num text-center font-mono text-[0.9375rem]";

export default function TosPage() {
  const entry = entryById["TOS"];
  return (
    <div>
      <PageHeader eyebrow="G · Table of Specifications" title="Table of Specifications">
        The final blueprint for the Term 1 examination. It covers only the objectives routed to EX in the{" "}
        <Link href="/tap" className="link-ink">TAP</Link>, and every item number below appears in the{" "}
        <Link href="/mock-exam" className="link-ink">Mock Exam</Link>. Content and calculations are preserved from my final TOS.
      </PageHeader>

      <EntrySection entry={entry}>
        <SubHeading n="Step 0">Decisions</SubHeading>
        <dl className="mt-4 grid overflow-hidden rounded-xl border border-line sm:grid-cols-2">
          {tosDecisions.map(([k, v]) => (
            <div key={k} className="border-b border-line bg-white px-5 py-3.5 sm:[&:nth-child(odd)]:border-r">
              <dt className="text-sm font-semibold text-plum">{k}</dt>
              <dd className="mt-0.5">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12">
          <SubHeading>Table of Specifications</SubHeading>
          <p className="mt-1 text-sm text-ink-muted md:hidden">Scroll the table sideways to see every column.</p>
          <div className="table-scroll mt-4">
            <table className="table-academic min-w-[66rem]">
              <caption className="sr-only">Table of Specifications, Science 5 Term 1 examination</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[22rem]">Objective No., competency code and text, and ABCD objective</th>
                  <th scope="col" className="text-center">No. of Days</th>
                  <th scope="col" className="text-center">%</th>
                  <th scope="col" className="text-center">No. of Items</th>
                  <th scope="col">Type of Test</th>
                  <th scope="col" className="text-center">Items per Type</th>
                  <th scope="col" className="text-center">Points</th>
                  <th scope="col">LOTS / HOTS (level)</th>
                  <th scope="col">Specific Item No.</th>
                </tr>
              </thead>
              <tbody>
                {tosRows.map((r, gi) =>
                  r.lines.map((l, i) => (
                    <tr key={r.objective + l.type} className={cn(gi % 2 === 1 && "bg-paper/70", i === r.lines.length - 1 && "[&>*]:!border-b-plum/20")}>
                      {i === 0 && (
                        <>
                          <th scope="row" rowSpan={r.lines.length} className="border-r border-line font-normal">
                            <Link href={`/tap#row-${r.objectiveId}`} className="link-ink">{r.objective}.</Link>{" "}
                            <span className="font-medium">{r.competency}</span>
                            <p className="mt-1.5 text-sm leading-snug text-ink-muted">{r.abcd}</p>
                          </th>
                          <td rowSpan={r.lines.length} className={numCell}>{r.days}</td>
                          <td rowSpan={r.lines.length} className={numCell}>{r.percent}</td>
                          <td rowSpan={r.lines.length} className={cn(numCell, "border-r border-line font-semibold text-plum")}>{r.items}</td>
                        </>
                      )}
                      <td>{l.type}</td>
                      <td className={numCell}>{l.items}</td>
                      <td className={numCell}>{l.points}</td>
                      <td className="text-sm">{l.level}</td>
                      <td className="whitespace-nowrap font-mono text-sm">{l.itemNos}</td>
                    </tr>
                  )),
                )}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">TOTAL</th>
                  <td className={numCell}>{tosTotal.days}</td>
                  <td className={numCell}>{tosTotal.percent}</td>
                  <td className={numCell}>{tosTotal.items}</td>
                  <td>{tosTotal.types}</td>
                  <td className={numCell}>{tosTotal.itemsPerType}</td>
                  <td className={numCell}>{tosTotal.points}</td>
                  <td className="text-sm">{tosTotal.levels}</td>
                  <td className="font-mono text-sm">{tosTotal.itemNos}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="mt-3 max-w-prose text-sm text-ink-muted">{tosNote}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <SubHeading>How the items were allocated</SubHeading>
            <div className="mt-3 max-w-prose space-y-3 leading-relaxed">
              {tosAllocation.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <div>
            <SubHeading>Summary by test type</SubHeading>
            <div className="table-scroll mt-4">
              <table className="table-academic min-w-[30rem]">
                <thead>
                  <tr>
                    {["Part and test type", "Item numbers", "No. of items", "Points per item", "Total points"].map((h, i) => (
                      <th scope="col" key={h} className={i > 1 ? "text-center" : undefined}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tosByType.filter((r) => r[0] !== "TOTAL").map((r) => (
                    <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i} className={i > 1 ? numCell : "font-mono text-sm"}>{c}</td>))}</tr>
                  ))}
                </tbody>
                {tosByType.filter((r) => r[0] === "TOTAL").map((r) => (
                  <tfoot key="total">
                    <tr>{r.map((c, i) => (i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i} className={i > 1 ? numCell : "font-mono text-sm"}>{c}</td>))}</tr>
                  </tfoot>
                ))}
              </table>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-xl bg-lavender-soft p-6">
          <SubHeading>Connection to the TAP and the mock exam</SubHeading>
          <p className="mt-2 max-w-prose leading-relaxed">
            The TAP routes O1, O2, O3, O5 and O9 to EX, and those are exactly the five objectives in this table. The item
            ranges in the last column are the item numbers in the mock exam, so each exam item traces back to one TAP row.
            O4 and O7 (PT) and O6 and O8 (WW) are assessed outside the exam.
          </p>
        </div>
      </EntrySection>
    </div>
  );
}
