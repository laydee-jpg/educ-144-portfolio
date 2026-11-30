import type { Metadata } from "next";
import { entries } from "@/content/entries";
import { papers } from "@/content/papers";
import { EntrySection, PageHeader } from "@/components/entry";
import { EntryIndex } from "@/components/page-parts";
import { PaperWithKey } from "@/components/paper";

export const metadata: Metadata = { title: "Assignments and Exercises" };

export default function AssignmentsPage() {
  const list = entries.filter((e) => e.section === "assignments");
  return (
    <div>
      <PageHeader eyebrow="D · Assignments and Exercises" title="Assignments and Exercises">
        The term&apos;s three graded Written Works (WW, 20% of the grade; DO 015 asks for 3 to 5 per term). WW2 and WW3
        assess the two objectives Assignment 2 routes to WW under Rule 3: O6 and O8.
      </PageHeader>
      <EntryIndex entries={list} />
      <div className="space-y-12">
        {list.map((e) => (
          <EntrySection key={e.id} entry={e}>{e.paperId && <PaperWithKey paper={papers[e.paperId]} />}</EntrySection>
        ))}
      </div>
    </div>
  );
}
