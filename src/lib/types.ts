// Shared content types. Academic content lives in src/content; components only render it.

export type Route = "EX" | "WW" | "PT";
export type Component = "Formative" | Route;

export type ScoreRow = { score: string; criteria: string };
export type Table = { headers: string[]; rows: string[][] };

export type Item =
  | { kind: "mc"; n: number; stem: string; options: string[]; answer: string; fixed?: string }
  | { kind: "tf"; n: number; stem: string; answer: "TRUE" | "FALSE" }
  | { kind: "completion"; n: number; stem: string; answer: string }
  | {
      kind: "open";
      n: number;
      stem: string;
      subparts?: string[];
      points: number;
      guideTitle?: string;
      guide: ScoreRow[];
      fixed?: string;
    }
  | {
      kind: "matching";
      pairs: { n: number; text: string; answer: string }[];
      options: { letter: string; text: string }[];
      unused?: string;
    }
  | {
      kind: "problem";
      n: number;
      title: string;
      stem: string;
      parts: string[];
      solution: string[];
      answers: string[];
    }
  | { kind: "stimulus"; title: string; intro?: string; table: Table; fixed?: string };

export type Part = {
  title: string;
  directions: string;
  items: Item[];
};

export type Paper = {
  id: string;
  header: string[]; // school header lines
  title: string;
  subtitle?: string;
  totalPoints: number;
  generalDirections?: string;
  parts: Part[];
  link?: { label: string; href: string };
  preparedBy?: string;
};

export type Reflection = {
  outcome: string;
  rationale: string;
  cognitive: string;
  revision: string; // always a planned revision unless real feedback is supplied
};

export type Section =
  | "quizzes"
  | "assignments"
  | "exit-tickets"
  | "performance-task"
  | "tos"
  | "mock-exam";

export type Entry = {
  id: string; // shared label used in TAP, pages and appendix, e.g. "Q1", "WW2", "PT2"
  title: string;
  section: Section;
  objectiveIds: string[];
  component: Component;
  status: "final" | "draft";
  summary: string;
  reflection: Reflection;
  paperId?: string;
  pdf?: string;
  philosophyLink?: number; // which teaching-philosophy belief this entry refers back to
};

export type Objective = {
  id: string;
  code: string;
  competency: string;
  abcd: string;
  outcome: string; // plain-language learning outcome
  level: string;
  band: "LOTS" | "HOTS";
  route: Route;
  rule: string;
  ruleWhy: string;
};

export type TapRow = {
  order: number;
  objectiveId: string;
  weeks: string;
  dates: string;
  formative: string[]; // entry ids
  summative: string[]; // entry ids
  summativeNote?: string;
};
