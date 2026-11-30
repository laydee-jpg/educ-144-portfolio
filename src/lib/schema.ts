import { z } from "zod";
import { objectives, tap } from "@/content/plan";
import { entries } from "@/content/entries";
import { papers } from "@/content/papers";
import { exitTickets, performanceTasks } from "@/content/tasks";
import { tosRows, tosTotal } from "@/content/tos";

// Zod checks that keep the portfolio's links and academic rules consistent.
// Run with `npm run validate` (also runs before every build).

const objectiveIds = objectives.map((o) => o.id);
const entryIds = entries.map((e) => e.id);

const ReflectionSchema = z.object({
  outcome: z.string().min(40),
  rationale: z.string().min(40),
  cognitive: z.string().min(20),
  revision: z.string().regex(/Planned revision|From first draft/, "revision must be labelled as planned"),
});

const EntrySchema = z.object({
  id: z.string(),
  title: z.string(),
  section: z.string(),
  objectiveIds: z.array(z.enum(objectiveIds as [string, ...string[]])).min(1),
  component: z.enum(["Formative", "EX", "WW", "PT"]),
  status: z.enum(["final", "draft"]),
  summary: z.string(),
  reflection: ReflectionSchema,
  paperId: z.string().optional().refine((p) => !p || p in papers, "paperId must exist"),
  pdf: z.string().optional(),
  philosophyLink: z.number().int().min(1).max(4).optional(),
});

const TapSchema = z.object({
  order: z.number(),
  objectiveId: z.enum(objectiveIds as [string, ...string[]]),
  weeks: z.string(),
  dates: z.string(),
  formative: z.array(z.enum(entryIds as [string, ...string[]])).min(1, "every competency needs a formative task"),
  summative: z.array(z.enum(entryIds as [string, ...string[]])).min(1),
  summativeNote: z.string().optional(),
});

export function validateContent(): string[] {
  const errors: string[] = [];
  const add = (label: string, r: { success: boolean; error?: z.ZodError }) => {
    if (!r.success) errors.push(`${label}: ${r.error!.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
  };

  entries.forEach((e) => add(`entry ${e.id}`, EntrySchema.safeParse(e)));
  tap.forEach((t) => add(`TAP ${t.objectiveId}`, TapSchema.safeParse(t)));

  // Every objective appears in the TAP exactly once.
  objectiveIds.forEach((id) => {
    const n = tap.filter((t) => t.objectiveId === id).length;
    if (n !== 1) errors.push(`objective ${id} appears ${n} times in the TAP`);
  });

  // Formative tasks referenced in the TAP must be ungraded; summative ones must match the objective's route.
  tap.forEach((t) => {
    const obj = objectives.find((o) => o.id === t.objectiveId)!;
    t.formative.forEach((id) => {
      const e = entries.find((x) => x.id === id)!;
      if (e.component !== "Formative") errors.push(`TAP ${t.objectiveId}: ${id} is listed as formative but is graded`);
    });
    const primary = entries.find((x) => x.id === t.summative[0])!;
    if (primary.component !== obj.route) errors.push(`TAP ${t.objectiveId}: route ${obj.route} but primary summative ${primary.id} is ${primary.component}`);
  });

  // WW and PT minimums (Assignment 2 Part 3) and per-term counts (DO 015 summary in Assignment 2).
  const ww = objectives.filter((o) => o.route === "WW").length;
  const pt = objectives.filter((o) => o.route === "PT").length;
  if (ww < 2) errors.push(`only ${ww} objectives routed to WW (need 2)`);
  if (pt < 2) errors.push(`only ${pt} objectives routed to PT (need 2)`);
  const wwTasks = entries.filter((e) => e.component === "WW").length;
  const ptTasks = entries.filter((e) => e.component === "PT").length;
  if (wwTasks < 3 || wwTasks > 5) errors.push(`${wwTasks} WW tasks (DO 015: 3 to 5 per term)`);
  if (ptTasks < 2 || ptTasks > 3) errors.push(`${ptTasks} PT tasks (DO 015: 2 to 3 per term)`);

  // Exit tickets and PT bodies exist for their entries.
  entries.filter((e) => e.section === "exit-tickets").forEach((e) => {
    if (!exitTickets.find((t) => t.id === e.id)) errors.push(`exit ticket body missing for ${e.id}`);
  });
  entries.filter((e) => e.section === "performance-task").forEach((e) => {
    const p = performanceTasks.find((t) => t.id === e.id);
    if (!p) return errors.push(`PT body missing for ${e.id}`);
    const total = p.rubric.reduce((s, r) => s + r.weight, 0);
    if (total !== 100) errors.push(`${e.id} rubric weights sum to ${total}, not 100`);
  });

  // TOS arithmetic.
  const days = tosRows.reduce((s, r) => s + r.days, 0);
  const items = tosRows.reduce((s, r) => s + r.items, 0);
  const lineItems = tosRows.reduce((s, r) => s + r.lines.reduce((a, l) => a + l.items, 0), 0);
  const points = tosRows.reduce((s, r) => s + r.lines.reduce((a, l) => a + parseInt(l.points), 0), 0);
  if (days !== tosTotal.days) errors.push(`TOS days ${days} ≠ ${tosTotal.days}`);
  if (items !== tosTotal.items || lineItems !== tosTotal.items) errors.push(`TOS items ${items}/${lineItems} ≠ ${tosTotal.items}`);
  if (points !== tosTotal.points) errors.push(`TOS points ${points} ≠ ${tosTotal.points}`);
  tosRows.forEach((r) => {
    if ((r.days / tosTotal.days) * tosTotal.items !== r.items) errors.push(`TOS ${r.objective}: items not proportional to days`);
  });

  // Paper point totals match their parts.
  Object.values(papers).forEach((p) => {
    let pts = 0;
    p.parts.forEach((part) =>
      part.items.forEach((it) => {
        if (it.kind === "mc" || it.kind === "tf" || it.kind === "completion") pts += 1;
        if (it.kind === "open") pts += it.points;
        if (it.kind === "matching") pts += it.pairs.length;
        if (it.kind === "problem") pts += it.parts.length;
      }),
    );
    if (pts !== p.totalPoints) errors.push(`paper ${p.id}: items add to ${pts}, header says ${p.totalPoints}`);
  });

  return errors;
}
