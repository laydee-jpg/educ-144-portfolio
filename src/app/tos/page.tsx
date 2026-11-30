import type { Metadata } from "next";
import Link from "next/link";
import { entryById } from "@/content/entries";
import { tosAllocation, tosByType, tosDecisions, tosNote, tosRows, tosTotal } from "@/content/tos";
import { EntrySection, PageHeader } from "@/components/entry";

export const metadata: Metadata = { title: "Table of Specifications" };

export default function TosPage() {
  const entry = entryById["TOS"];
  return (
    <div>
      <PageHeader eyebrow="G · Table of Specifications" title="Table of Specifications">
        The final blueprint for the Term 1 examination. It covers only the objectives routed to EX in the{" "}
        <Link href="/tap" className="link link-primary">TAP</Link>, and every item number below appears in the{" "}
        <Link href="/mock-exam" className="link link-primary">Mock Exam</Link>. Content and calculations are preserved from my final TOS.
      </PageHeader>

      <EntrySection entry={entry}>
        <h3 className="text-xl font-bold text-plum">Step 0. Decisions</h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-base-300">
          <table className="table table-sm">
            <tbody>{tosDecisions.map(([k, v]) => <tr key={k}><th scope="row" className="w-72 bg-lavender text-plum">{k}</th><td>{v}</td></tr>)}</tbody>
          </table>
        </div>

        <h3 className="mt-8 text-xl font-bold text-plum">Table of Specifications</h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-base-300">
          <table className="table table-sm min-w-[60rem]">
            <caption className="sr-only">Table of Specifications, Science 5 Term 1 examination</caption>
            <thead className="bg-plum text-white">
              <tr>
                <th scope="col" className="w-80">Objective No., competency code and text, and ABCD objective</th>
                <th scope="col">No. of Days</th><th scope="col">%</th><th scope="col">No. of Items</th>
                <th scope="col">Type of Test</th><th scope="col">Items per Type</th><th scope="col">Points</th>
                <th scope="col">LOTS / HOTS (level)</th><th scope="col">Specific Item No.</th>
              </tr>
            </thead>
            <tbody>
              {tosRows.map((r) =>
                r.lines.map((l, i) => (
                  <tr key={r.objective + l.type} className="align-top">
                    {i === 0 && (
                      <>
                        <th scope="row" rowSpan={r.lines.length} className="bg-white font-normal">
                          <Link href={`/tap#row-${r.objectiveId}`} className="font-bold text-plum hover:underline">{r.objective}.</Link> {r.competency}
                          <p className="mt-1 text-xs text-ink-muted">{r.abcd}</p>
                        </th>
                        <td rowSpan={r.lines.length}>{r.days}</td>
                        <td rowSpan={r.lines.length}>{r.percent}</td>
                        <td rowSpan={r.lines.length}>{r.items}</td>
                      </>
                    )}
                    <td>{l.type}</td><td>{l.items}</td><td>{l.points}</td><td>{l.level}</td><td className="whitespace-nowrap">{l.itemNos}</td>
                  </tr>
                )),
              )}
              <tr className="bg-lavender font-bold text-plum">
                <th scope="row">TOTAL</th><td>{tosTotal.days}</td><td>{tosTotal.percent}</td><td>{tosTotal.items}</td>
                <td>{tosTotal.types}</td><td>{tosTotal.itemsPerType}</td><td>{tosTotal.points}</td><td>{tosTotal.levels}</td><td>{tosTotal.itemNos}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-ink-muted">{tosNote}</p>

        <h3 className="mt-8 text-xl font-bold text-plum">How the items were allocated</h3>
        {tosAllocation.map((p) => <p key={p} className="mt-2">{p}</p>)}

        <h3 className="mt-8 text-xl font-bold text-plum">Summary by test type</h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-base-300">
          <table className="table table-sm">
            <thead className="bg-lavender text-plum"><tr>{["Part and test type", "Item numbers", "No. of items", "Points per item", "Total points"].map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead>
            <tbody>{tosByType.map((r) => <tr key={r[0]} className={r[0] === "TOTAL" ? "font-bold" : ""}>{r.map((c, i) => (i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
          </table>
        </div>

        <h3 className="mt-8 text-xl font-bold text-plum">Connection to the TAP and the mock exam</h3>
        <p className="mt-2">
          The TAP routes O1, O2, O3, O5 and O9 to EX, and those are exactly the five objectives in this table. The item
          ranges in the last column are the item numbers in the mock exam, so each exam item traces back to one TAP row.
          O4 and O7 (PT) and O6 and O8 (WW) are assessed outside the exam.
        </p>
      </EntrySection>
    </div>
  );
}
