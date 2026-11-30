import type { Metadata } from "next";
import { entries } from "@/content/entries";
import { papers } from "@/content/papers";
import { EntrySection, PageHeader } from "@/components/entry";
import { EntryIndex } from "@/components/page-parts";
import { PaperWithKey } from "@/components/paper";

export const metadata: Metadata = { title: "Quizzes" };

export default function QuizzesPage() {
  const list = entries.filter((e) => e.section === "quizzes");
  return (
    <div>
      <PageHeader eyebrow="C · Quizzes" title="Quizzes">
        Both quizzes are <strong className="text-plum">UNGRADED formative checks</strong>. Following Assignment 2, Part 3
        and DO 015, s. 2026, they are evidence of practice and are not used in grade computation.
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
