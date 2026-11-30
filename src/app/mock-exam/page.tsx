import type { Metadata } from "next";
import Link from "next/link";
import { entryById } from "@/content/entries";
import { mockExam } from "@/content/mock-exam";
import { EntrySection, PageHeader } from "@/components/entry";
import { AnswerKey, PaperSheet } from "@/components/paper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const metadata: Metadata = { title: "Mock Exam" };

export default function MockExamPage() {
  const entry = entryById["TE"];
  return (
    <div>
      <PageHeader eyebrow="H · Mock Exam" title="Mock Exam: Term 1 Examination">
        My final approved mock exam, built from the <Link href="/tos" className="link-ink">Table of Specifications</Link>.
        Item numbering, choices, tables and directions are preserved. Two corrections I approved are applied and marked.
      </PageHeader>
      <EntrySection entry={entry}>
        <Tabs defaultValue="exam">
          <div className="flex justify-center">
            <TabsList aria-label="Mock exam views">
              <TabsTrigger value="exam">Exam paper</TabsTrigger>
              <TabsTrigger value="key">Answer key and scoring guides</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="exam"><PaperSheet paper={mockExam} /></TabsContent>
          <TabsContent value="key">
            <div className="mx-auto max-w-[54rem] rounded-xl border border-line bg-white p-5 shadow-soft sm:p-10"><AnswerKey paper={mockExam} /></div>
          </TabsContent>
        </Tabs>
      </EntrySection>
    </div>
  );
}
