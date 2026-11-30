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
        My final approved mock exam, built from the <Link href="/tos" className="link link-primary">Table of Specifications</Link>.
        Item numbering, choices, tables and directions are preserved. Two corrections I approved are applied and marked.
      </PageHeader>
      <EntrySection entry={entry}>
        <Tabs defaultValue="exam">
          <TabsList aria-label="Mock exam views">
            <TabsTrigger value="exam">Exam paper</TabsTrigger>
            <TabsTrigger value="key">Answer key and scoring guides</TabsTrigger>
          </TabsList>
          <TabsContent value="exam"><PaperSheet paper={mockExam} /></TabsContent>
          <TabsContent value="key">
            <div className="rounded-2xl border border-base-300 bg-white p-5 sm:p-8"><AnswerKey paper={mockExam} /></div>
          </TabsContent>
        </Tabs>
      </EntrySection>
    </div>
  );
}
