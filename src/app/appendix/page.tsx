import type { Metadata } from "next";
import Link from "next/link";
import { entries, entryHref } from "@/content/entries";
import { objectives } from "@/content/plan";
import { PageHeader } from "@/components/entry";
import { ObjectiveChip, RouteChip } from "@/components/chips";
import { asset } from "@/lib/utils";

export const metadata: Metadata = { title: "Appendix" };

const sectionLabel: Record<string, string> = {
  quizzes: "C · Quizzes",
  assignments: "D · Assignments and Exercises",
  "exit-tickets": "E · Exit Tickets",
  "performance-task": "F · Performance Tasks",
  tos: "G · Table of Specifications",
  "mock-exam": "H · Mock Exam",
};

export default function AppendixPage() {
  return (
    <div>
      <PageHeader eyebrow="I · Appendix" title="Appendix of Complete Outputs">
        Every assessment output, labelled with the same ID used in the TAP and on its entry page. The complete output
        is on the entry page; where an original file exists, it is linked here too.
      </PageHeader>

      <div className="overflow-x-auto rounded-2xl border border-base-300 bg-white">
        <table className="table">
          <caption className="sr-only">Appendix index of outputs</caption>
          <thead className="bg-plum text-white">
            <tr>
              <th scope="col">Label</th><th scope="col">Output</th><th scope="col">TAP entry (objective)</th>
              <th scope="col">Learning outcome</th><th scope="col">Type</th><th scope="col">Open</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.id} id={`A-${e.id}`} className="scroll-mt-28 align-top">
                <th scope="row"><span className="rounded-lg bg-plum px-2 py-1 text-sm text-white">A-{e.id}</span></th>
                <td>
                  <p className="font-semibold">{e.title}</p>
                  <p className="text-xs text-ink-muted">{sectionLabel[e.section]}{e.status === "draft" ? " · new draft" : ""}</p>
                </td>
                <td><div className="flex flex-wrap gap-1">{e.objectiveIds.map((id) => <ObjectiveChip key={id} id={id} />)}</div></td>
                <td className="text-sm">{e.objectiveIds.map((id) => objectives.find((o) => o.id === id)!.outcome).join(" ")}</td>
                <td><RouteChip route={e.component} short /></td>
                <td className="whitespace-nowrap text-sm">
                  <Link href={entryHref(e.id)} className="link link-primary block">Full entry</Link>
                  {e.pdf && <a href={asset(e.pdf)} target="_blank" rel="noreferrer" className="link link-primary block">Original PDF ↗</a>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm text-ink-muted">
        Original PDFs are the files as first submitted. Approved corrections (mock exam items 9 and 38, Online Quiz item 1,
        Quiz Sheet item 7) appear on the entry pages and are not yet in these PDFs.
      </p>
    </div>
  );
}
