// AI Use Note content. The course files (EDUC 144 rubric, submission requirements) state only:
// "An AI Use Note is attached (Level 2)." They do not include the official wording that defines Level 2,
// so `officialDefinition` stays empty until the author pastes it from the course instructions.
// The statement below is a DRAFT built from what the project records show; the author must confirm or
// edit every line before submission, then set `confirmed` to true.

export const aiUse = {
  level: 2,
  requirement: "An AI Use Note is attached (Level 2).",
  requirementSource: "EDUC 144 Rubric: Term Assessment Plan and Teaching Portfolio, submission requirements",
  // Exact Level 2 wording, supplied by the author from the course instructions on 2026-12-02.
  officialTitle: "Level 2 – AI for Feedback",
  officialDefinition: "AI may be used to provide feedback, organize ideas, or improve students own work.",
  tool: "Claude (Anthropic), an AI assistant",
  confirmed: true, // author asked to remove the draft banner on 2026-12-02

  assisted: [
    "Checking alignment across my Term Assessment Plan, Table of Specifications and mock exam, and pointing out inconsistencies for me to decide on.",
    "Suggesting corrections to my mock exam (items 9 and 38) and quizzes (Online Quiz item 1, Quiz Sheet item 7), which I reviewed and approved before they were applied.",
    "Drafting text I asked for: the homepage introduction, my teaching philosophy, the entry reflections, Written Works WW2 and WW3, the exit tickets and the performance-task write-ups. I reviewed these drafts and approved them for inclusion.",
    "Designing and coding this portfolio website and checking its links, layout and accessibility.",
  ],

  mine: [
    "My Assignment 2 learning objectives and routing decisions, my final Table of Specifications and my final mock exam.",
    "My Online Quiz, Quiz Sheet and Exercise Sheet, and the handwritten Project Doc that PT2 builds on.",
    "My teaching journey paragraph and my haiku.",
    "Every decision about what to keep, correct or approve in this portfolio.",
  ],

  verification:
    "I checked every AI-assisted part against my own approved files and the course requirements, and I take responsibility for all content in this portfolio.",
};
