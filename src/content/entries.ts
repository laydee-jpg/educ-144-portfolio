import type { Entry } from "@/lib/types";

// Every assessment entry in the portfolio. `id` is the shared label used in the TAP, on entry pages and
// in the Appendix. Reflections are written in the author's voice; every revision is a PLANNED revision,
// because the assessments have not been administered to learners.

export const entries: Entry[] = [
  // ---------------- Quizzes (UNGRADED formative, per Assignment 2 Part 3 and DO 015) ----------------
  {
    id: "Q1",
    title: "Quiz No. 1 (Online)",
    section: "quizzes",
    objectiveIds: ["O1", "O2", "O3", "O5"],
    component: "Formative",
    status: "final",
    summary: "10-item Google Forms quiz (5 multiple choice, 5 true or false) that checks the term's first three competencies before the summative tests.",
    paperId: "online-quiz",
    pdf: "/pdf/Pernito_Online_Quiz.pdf",
    philosophyLink: 2,
    reflection: {
      outcome: "Learners should be able to tell useful from harmful uses of materials (O1), pick a suitable material (O2), name the cause of a change such as browning or melting (O3), and recognize the 5R practice in a situation (O5).",
      rationale: "Selected-response items give me fast, auto-scored evidence across four objectives in about ten minutes. Because it is online, I can see item-level results right away and find which objective needs more time before Summative Test 1. I keep it ungraded so learners treat it as a check, not a test.",
      cognitive: "Mostly Understanding and Applying (LOTS). Items 1 and 2 ask learners to apply properties to a new situation; items 3, 4 and 7 ask them to explain a change. None of the items reaches Analyzing, which is why O9 gets its own formative ticket.",
      revision: "Correction already made: a review before this portfolio showed that item 1's keyed answer gave the wrong reason (wood “is used for making fire”), and I approved changing it to “a poor conductor of heat.” Planned revision: I would rewrite option D of item 2 so all four options talk about the same thing, and I would add one item for O9.",
    },
  },
  {
    id: "Q2",
    title: "Quiz No. 2 (Sheet)",
    section: "quizzes",
    objectiveIds: ["O1", "O2", "O3", "O5"],
    component: "Formative",
    status: "final",
    summary: "12-point paper quiz: 6 completion items for key terms and 3 short essays that ask learners to explain in their own words.",
    paperId: "quiz-sheet",
    pdf: "/pdf/Pernito_Quiz_Sheet.pdf",
    philosophyLink: 2,
    reflection: {
      outcome: "Learners should recall key terms (properties, rust, oxygen, repair, recycling) and explain why a material suits its use, what causes rust and how one R manages waste.",
      rationale: "Completion items check vocabulary without the guessing that multiple choice allows. The three essays show me whether learners can put the ideas into sentences, which prepares them for the constructed-response part of the term exam and for the written works.",
      cognitive: "Part I is Remembering. Part II reaches Understanding (items 7 and 9) and Applying (item 8 asks for a protection method and why it works).",
      revision: "Correction already made: item 7 was cut off in my file, and I approved completing the stem so it matches its scoring guide. Planned revision: I would give the essays more writing space and turn the scoring guides into a learner-friendly checklist so the feedback is easier to act on.",
    },
  },

  // ---------------- Assignments and Exercises (graded Written Works) ----------------
  {
    id: "WW1",
    title: "Exercise No. 1: Matching and Solving",
    section: "assignments",
    objectiveIds: ["O1", "O2", "O3", "O5", "O6"],
    component: "WW",
    status: "final",
    summary: "20-point exercise: 10 matching items on properties and conditions, and 4 word problems built on reduce, reuse, recycle and heating water.",
    paperId: "exercise",
    pdf: "/pdf/Pernito_Exercise_Sheet.pdf",
    philosophyLink: 4,
    reflection: {
      outcome: "Learners should match everyday situations to the property or condition that explains them, and use simple data to show how much waste a 5R practice saves.",
      rationale: "Matching with two extra choices makes learners discriminate between close ideas such as “exposure to oxygen” and “oxygen together with water.” The word problems connect the 5Rs to numbers learners can see, and the answer key with worked solutions lets any checker give the same score.",
      cognitive: "Part I is Understanding. Part II is Applying, but mostly arithmetic: only Problem 4(c) asks a science idea directly.",
      revision: "Planned revision: I would add one sentence to Problems 1 to 3 asking learners to explain which R the numbers show and why it helps, so the science counts as much as the computation.",
    },
  },
  {
    id: "WW2",
    title: "Written Work No. 2: Our Classroom Waste Plan",
    section: "assignments",
    objectiveIds: ["O6"],
    component: "WW",
    status: "draft",
    summary: "6-point in-class written response: learners use the class's weekly waste data to propose two 5R practices and explain how each lowers the waste.",
    paperId: "waste-plan",
    philosophyLink: 3,
    reflection: {
      outcome: "Learners should explain how at least two 5R practices can manage a real classroom waste problem, with a valid reason for each (O6).",
      rationale: "Assignment 2 routes O6 to Written Works under Rule 3 because it needs reasoning in the learner's own words. Writing in class keeps the work authentic. Reusing the waste data from Exercise No. 1 gives learners a real problem they already understand.",
      cognitive: "Understanding: learners explain the meaning of a practice in a new context. They do not yet judge which practice is best, which would be Evaluating.",
      revision: "Planned revision: if many answers only name a practice, I would add a sentence starter (“This lowers our waste because …”) for learners who need it, and an optional third question asking which practice would help most and why.",
    },
  },
  {
    id: "WW3",
    title: "Written Work No. 3: Why These Materials?",
    section: "assignments",
    objectiveIds: ["O8"],
    component: "WW",
    status: "draft",
    summary: "6-point individual paragraph written after the design sheet is approved: learners justify two of their group's materials using properties and the product's use.",
    paperId: "materials-justification",
    philosophyLink: 4,
    reflection: {
      outcome: "Learners should justify why their chosen recyclable materials suit their product, giving at least two reasons based on properties and intended use (O8).",
      rationale: "Rule 3 sends O8 to Written Works because justifying needs extended reasoning. Doing it individually after a group design gives me evidence of each learner's own thinking, which the group performance task cannot.",
      cognitive: "Evaluating (HOTS): learners judge materials against a purpose and compare them with a worse alternative.",
      revision: "Planned revision: I would pilot the three guiding questions with one example paragraph about a different product, so learners see what a full justification looks like without copying it.",
    },
  },

  // ---------------- Exit tickets (UNGRADED formative) ----------------
  {
    id: "ET-O3",
    title: "Exit Ticket: Change Haiku",
    section: "exit-tickets",
    objectiveIds: ["O3"],
    component: "Formative",
    status: "draft",
    summary: "A 3–5 minute haiku: material, the change it went through, and the condition that caused it.",
    philosophyLink: 2,
    reflection: {
      outcome: "Learners should describe one change in a material and name the condition (oxygen, water or heat) that caused it.",
      rationale: "A three-line haiku is short enough for the last minutes of a lesson, and each line maps to one thing I need to see. It also lets learners use their own words, which shows me whether they understand the cause or are only repeating a term.",
      cognitive: "Understanding: learners explain a change and its cause in their own words.",
      revision: "Planned revision: I would add a picture prompt for learners who struggle to write, and collect the tickets in three piles by the quick check so the next-day decision takes less time.",
    },
  },
  {
    id: "ET-O9",
    title: "Exit Ticket: Which Jar?",
    section: "exit-tickets",
    objectiveIds: ["O9"],
    component: "Formative",
    status: "draft",
    summary: "Two pictured set-ups that differ in one condition; learners name the condition and one piece of evidence.",
    philosophyLink: 2,
    reflection: {
      outcome: "Learners should analyze two set-ups and identify the condition that caused the difference in results.",
      rationale: "O9 is the term's analysis objective, and the quizzes do not reach it. A single pictured comparison checks exactly that skill in two minutes before Summative Test 1.",
      cognitive: "Analyzing (HOTS): learners compare set-ups and isolate the one condition that changed.",
      revision: "Planned revision: I would use a set-up learners have not seen in class, so the ticket tests analysis rather than memory of the demonstration.",
    },
  },
  {
    id: "ET-O4",
    title: "Exit Ticket: Prediction Card",
    section: "exit-tickets",
    objectiveIds: ["O4"],
    component: "Formative",
    status: "draft",
    summary: "Before the investigation, learners predict which apple slice will brown first and why; predictions are checked against the results.",
    philosophyLink: 2,
    reflection: {
      outcome: "Learners should state a testable prediction about how air and warmth will change a material before investigating.",
      rationale: "A prediction shows me misconceptions before the performance task starts, such as thinking light causes browning, so I can address them while learners still have time to plan.",
      cognitive: "Understanding moving toward Analyzing: learners reason from what they know about oxygen and heat.",
      revision: "Planned revision: I would ask learners to revisit their own card after the investigation and write one sentence on whether the evidence supported it.",
    },
  },
  {
    id: "ET-O6",
    title: "Exit Ticket: Waste Haiku",
    section: "exit-tickets",
    objectiveIds: ["O6"],
    component: "Formative",
    status: "draft",
    summary: "Line 1 a waste item, line 2 the R used, line 3 how it helps.",
    philosophyLink: 2,
    reflection: {
      outcome: "Learners should connect one waste item to an R and say how it helps manage waste.",
      rationale: "It uses the same haiku format as the Change Haiku, so learners spend their time on the science, not on new instructions. It previews the reasoning WW2 will grade.",
      cognitive: "Understanding: learners explain how a practice helps.",
      revision: "Planned revision: if many learners repeat the same item (such as plastic bottles), I would hand out picture cards so each learner works with a different waste item.",
    },
  },
  {
    id: "ET-O7",
    title: "Formative Check: Design-Sheet Conference",
    section: "exit-tickets",
    objectiveIds: ["O7"],
    component: "Formative",
    status: "draft",
    summary: "The teacher's approval step for PT2: a short conference on whether the design is feasible before building starts. Not scored.",
    philosophyLink: 1,
    reflection: {
      outcome: "Learners should produce a feasible design that names each material and the product's use before they build.",
      rationale: "Feedback is most useful before materials are cut. The conference catches unsafe or unworkable designs early, which is exactly what the approval step in my Project Doc was for.",
      cognitive: "Creating (planning stage): learners generate and refine a design.",
      revision: "Planned revision: I would use a three-question checklist during each conference so every group gets the same kind of feedback.",
    },
  },
  {
    id: "ET-O8",
    title: "Formative Check: Partner Property Check",
    section: "exit-tickets",
    objectiveIds: ["O8"],
    component: "Formative",
    status: "draft",
    summary: "Partners read each other's draft justification and tick whether a property is named and linked to the product's use.",
    philosophyLink: 2,
    reflection: {
      outcome: "Learners should check that a justification names a property and links it to the product's use.",
      rationale: "Peer checking gives every learner feedback on WW3 before it is graded, and checking someone else's work helps them notice the same gaps in their own.",
      cognitive: "Evaluating: learners judge a justification against two criteria.",
      revision: "Planned revision: I would model the check once with a weak and a strong example so partners know what “linked to the use” looks like.",
    },
  },

  // ---------------- Performance tasks (PT) ----------------
  {
    id: "PT1",
    title: "Performance Task 1: Browning Detectives",
    section: "performance-task",
    objectiveIds: ["O4"],
    component: "PT",
    status: "draft",
    summary: "Groups run a fair test on apple slices (air vs sealed vs warm), record observations at 0, 15 and 30 minutes, and conclude which condition caused faster browning.",
    philosophyLink: 3,
    reflection: {
      outcome: "Learners should carry out a simple investigation and identify, from their own observations, the condition responsible for a change in a material (O4).",
      rationale: "Rule 2 routes O4 to a performance task because only doing the investigation shows that learners can investigate. The exam objective O9 checks the narrower skill of reading someone else's results; this task checks the full process.",
      cognitive: "Analyzing (HOTS): learners compare set-ups they built themselves and connect evidence to a conclusion.",
      revision: "Planned revision: I would add a fourth set-up that learners design themselves, and I would trial the 30-minute timing with real apples to make sure the browning is visible within one class period.",
    },
  },
  {
    id: "PT2",
    title: "Performance Task 2: Eco-Design Team",
    section: "performance-task",
    objectiveIds: ["O7"],
    component: "PT",
    status: "draft",
    summary: "Groups of 5 design, build, test and present one original, useful product made from local recyclable materials, scored with a weighted analytic rubric.",
    philosophyLink: 3,
    reflection: {
      outcome: "Learners should design a useful product from locally available recyclable materials, with a feasible design that identifies each material and the product's use (O7).",
      rationale: "Rule 2 routes O7 to a performance task because designing can only be shown by designing. The approved design sheet, the five-use test and the presentation each give observable evidence for a rubric criterion.",
      cognitive: "Creating (HOTS): learners generate an original product that solves a real need.",
      revision: "Planned revision: my first rubric listed Originality and Creativity separately with no descriptors. I merged the overlapping criteria, added weights and four-level descriptors, and made safety a pass/fail check. After using it, I would test whether two raters give the same scores and tighten any descriptor where they disagree.",
    },
  },

  // ---------------- Examination (EX) ----------------
  {
    id: "TOS",
    title: "Table of Specifications: Term 1 Examination",
    section: "tos",
    objectiveIds: ["O1", "O2", "O3", "O9", "O5"],
    component: "EX",
    status: "final",
    summary: "Final blueprint for the 40-item, 50-point term examination, allocated by instructional days across the five exam-routed objectives.",
    pdf: "/pdf/Pernito_Final_TOS_Grade5_Science.pdf",
    philosophyLink: 1,
    reflection: {
      outcome: "The TOS makes sure the exam samples every EX-routed objective in proportion to the 10 instructional days spent on it.",
      rationale: "It is the content-validity record for the exam: each item number traces to one objective, one test type and one cognitive level.",
      cognitive: "It plans 36 LOTS items (44 points) and 4 HOTS items (6 points), all from O9.",
      revision: "From first draft to final: my Assignment 2 draft had 50 items over 12 days and included Objective 7, which I had routed to PT. The final TOS uses the 40 items Reference A sets for Key Stage 2, removes Objective 7, and adds O9 so the exam's higher-order items trace to a real objective. Planned revision: I would raise the HOTS share by turning one O5 constructed-response item into an analysis task.",
    },
  },
  {
    id: "TE",
    title: "Mock Exam: Term 1 Examination",
    section: "mock-exam",
    objectiveIds: ["O1", "O2", "O3", "O9", "O5"],
    component: "EX",
    status: "final",
    summary: "40 items, 50 points, four test types, with answer key and scoring guides for the constructed-response items.",
    paperId: "mock-exam",
    pdf: "/pdf/Pernito_Final_Mock_Exam_Grade5_Science_Final_Submission.pdf",
    philosophyLink: 4,
    reflection: {
      outcome: "Learners should show, under exam conditions, that they can identify, select, describe, analyze and recognize, as stated in O1, O2, O3, O9 and O5.",
      rationale: "Rule 4 fits these objectives: they can be answered in fixed time, under supervision, with no outside materials, against a key written in advance. Four test types let each objective be sampled more than one way.",
      cognitive: "Parts I to III are LOTS. Items 11 to 13 and 38 are Analyzing (HOTS), using unfamiliar set-ups in tables.",
      revision: "Corrections already made: a review before this portfolio found two errors, and I approved fixing them: item 9's option D said “nail” instead of “spoon,” and item 38's table showed the airtight slice browning faster, which contradicted my own key. Planned revision: I would check every data table against the key with a second reader, and retag item 6 as Understanding in the TOS.",
    },
  },
];

export const entryById = Object.fromEntries(entries.map((e) => [e.id, e])) as Record<string, Entry>;

export const sectionPath: Record<Entry["section"], string> = {
  quizzes: "/quizzes",
  assignments: "/assignments",
  "exit-tickets": "/exit-tickets",
  "performance-task": "/performance-task",
  tos: "/tos",
  "mock-exam": "/mock-exam",
};

export const entryHref = (id: string) => {
  const e = entryById[id];
  return `${sectionPath[e.section]}#${e.id}`;
};
