import type { Objective, TapRow } from "@/lib/types";

// Source: Pernito_Assignment#2.docx (Parts 1–3) and Pernito_Final_TOS_Grade5_Science.pdf (Objective 9).
// Competency codes follow the Revised K to 10 Curriculum Guide named in Assignment 2 (not MATATAG).

export const objectives: Objective[] = [
  {
    id: "O1",
    code: "S5MT-Ia-b-1",
    competency: "Use the properties of materials whether they are useful or harmful.",
    abcd:
      "(A) Grade 5 learners will (B) identify whether common materials are useful or harmful (C) when given examples of materials and their properties (D) with at least 4 out of 5 examples correctly classified.",
    outcome: "Identify whether common materials are useful or harmful.",
    level: "Understanding",
    band: "LOTS",
    route: "EX",
    rule: "Rule 4",
    ruleWhy:
      "Identification and classification can be answered under fixed examination conditions and scored with a key.",
  },
  {
    id: "O2",
    code: "S5MT-Ia-b-1",
    competency: "Use the properties of materials whether they are useful or harmful.",
    abcd:
      "(A) Grade 5 learners will (B) determine the suitability of a material for a particular purpose (C) when presented with different materials and their properties (D) by correctly selecting an appropriate material in at least 4 out of 5 situations.",
    outcome: "Choose a suitable material for a particular purpose.",
    level: "Applying",
    band: "LOTS",
    route: "EX",
    rule: "Rule 4",
    ruleWhy:
      "Learners can determine material suitability through selected-response or short-answer items.",
  },
  {
    id: "O3",
    code: "S5MT-Ic-d-2",
    competency:
      "Investigate changes that happen in materials under the presence or lack of oxygen and application of heat.",
    abcd:
      "(A) Grade 5 learners will (B) describe changes that occur in materials (C) when given examples involving exposure to oxygen or heat (D) by correctly explaining at least 4 out of 5 situations.",
    outcome: "Describe changes in materials caused by oxygen or heat.",
    level: "Understanding",
    band: "LOTS",
    route: "EX",
    rule: "Rule 4",
    ruleWhy: "Learners can explain material changes through written examination questions.",
  },
  {
    id: "O4",
    code: "S5MT-Ic-d-2",
    competency:
      "Investigate changes that happen in materials under the presence or lack of oxygen and application of heat.",
    abcd:
      "(A) Grade 5 learners will (B) investigate how oxygen and heat affect materials (C) using a given set of observations from a simple investigation (D) by identifying the condition responsible for the observed change in at least 4 out of 5 cases.",
    outcome: "Carry out a simple investigation of how oxygen and heat change a material.",
    level: "Analyzing",
    band: "HOTS",
    route: "PT",
    rule: "Rule 2",
    ruleWhy:
      "Investigating how materials change requires demonstrating an investigation rather than merely knowing how.",
  },
  {
    id: "O9",
    code: "S5MT-Ic-d-2",
    competency:
      "Investigate changes that happen in materials under the presence or lack of oxygen and application of heat.",
    abcd:
      "(A) Grade 5 learners will (B) analyze the results of a simple investigation to identify the condition (oxygen, moisture or heat) responsible for a change in a material (C) when given a written description, table or picture of an unfamiliar set-up and its results (D) correctly in at least 3 out of 4 cases.",
    outcome: "Analyze investigation results to find the condition that caused a change.",
    level: "Analyzing",
    band: "HOTS",
    route: "EX",
    rule: "Part 3 worked example + Rule 4",
    ruleWhy:
      "Following the worked example, a narrower examination objective was written from the PT-routed investigation competency. It can be answered in fixed time, under supervision, against a key.",
  },
  {
    id: "O5",
    code: "S5MT-Ie-g-3",
    competency:
      "Recognize the importance of recycle, reduce, reuse, recover and repair in waste management.",
    abcd:
      "(A) Grade 5 learners will (B) identify appropriate practices under the 5Rs (C) when presented with common waste-management situations (D) by correctly identifying at least 4 out of 5 practices.",
    outcome: "Identify appropriate 5R practices in waste situations.",
    level: "Understanding",
    band: "LOTS",
    route: "EX",
    rule: "Rule 4",
    ruleWhy: "Identifying 5R practices can be assessed under fixed examination conditions.",
  },
  {
    id: "O6",
    code: "S5MT-Ie-g-3",
    competency:
      "Recognize the importance of recycle, reduce, reuse, recover and repair in waste management.",
    abcd:
      "(A) Grade 5 learners will (B) explain how the 5Rs can help manage waste (C) when given a classroom or community waste problem (D) by providing at least two appropriate practices with valid explanations.",
    outcome: "Explain how the 5Rs can manage a real waste problem.",
    level: "Understanding",
    band: "LOTS",
    route: "WW",
    rule: "Rule 3",
    ruleWhy:
      "The objective requires learners to explain responses to a waste-management problem in their own words.",
  },
  {
    id: "O7",
    code: "S5MT-Ih-i-4",
    competency:
      "Design a product out of local, recyclable solid and/or liquid materials in making useful products.",
    abcd:
      "(A) Grade 5 learners will (B) design a useful product using recyclable materials (C) when provided with a selection of locally available recyclable materials (D) by producing a feasible design that identifies the material and its intended use.",
    outcome: "Design and make a useful product from local recyclable materials.",
    level: "Creating",
    band: "HOTS",
    route: "PT",
    rule: "Rule 2",
    ruleWhy: "Designing a product requires learners to actually demonstrate the design task.",
  },
  {
    id: "O8",
    code: "S5MT-Ih-i-4",
    competency:
      "Design a product out of local, recyclable solid and/or liquid materials in making useful products.",
    abcd:
      "(A) Grade 5 learners will (B) justify the suitability of selected recyclable materials for a proposed product (C) when presented with a product-design situation (D) by giving at least two valid reasons based on the materials' properties and intended use.",
    outcome: "Justify why chosen recyclable materials suit a product.",
    level: "Evaluating",
    band: "HOTS",
    route: "WW",
    rule: "Rule 3",
    ruleWhy:
      "Justifying material selection requires extended reasoning in the learner's own words.",
  },
];

// Teaching order follows the competency codes. Weeks fit Term 1 of SY 2026–2027
// (classes June 15 – Sept 1, 2026 after opening week June 8–11; end-of-term assessment Sept 2–15).
export const tap: TapRow[] = [
  { order: 1, objectiveId: "O1", weeks: "Weeks 1–2", dates: "June 8–19", formative: ["Q1", "Q2"], summative: ["TE"], summativeNote: "Mock exam items 1–4, 21–22, 29, 36 · also Summative Test 1" },
  { order: 2, objectiveId: "O2", weeks: "Weeks 1–2", dates: "June 8–19", formative: ["Q1", "Q2"], summative: ["TE"], summativeNote: "Mock exam items 5–8, 23–24, 30, 37 · also Summative Test 1" },
  { order: 3, objectiveId: "O3", weeks: "Weeks 3–5", dates: "June 22 – July 10", formative: ["ET-O3", "Q1", "Q2"], summative: ["TE"], summativeNote: "Mock exam items 9–10, 25, 31 · also Summative Test 1" },
  { order: 4, objectiveId: "O9", weeks: "Weeks 3–5", dates: "June 22 – July 10", formative: ["ET-O9"], summative: ["TE"], summativeNote: "Mock exam items 11–13, 38 · also Summative Test 1" },
  { order: 5, objectiveId: "O4", weeks: "Weeks 3–5", dates: "June 22 – July 10", formative: ["ET-O4"], summative: ["PT1"] },
  { order: 6, objectiveId: "O5", weeks: "Weeks 6–8", dates: "July 13–31", formative: ["Q1", "Q2"], summative: ["TE"], summativeNote: "Mock exam items 14–20, 26–28, 32–35, 39–40 · also Summative Test 2" },
  { order: 7, objectiveId: "O6", weeks: "Weeks 6–8", dates: "July 13–31", formative: ["ET-O6"], summative: ["WW2", "WW1"], summativeNote: "WW1 (Exercise No. 1) also practises O1–O3 and O5" },
  { order: 8, objectiveId: "O7", weeks: "Weeks 9–12", dates: "Aug 3 – Sept 1", formative: ["ET-O7"], summative: ["PT2"] },
  { order: 9, objectiveId: "O8", weeks: "Weeks 9–12", dates: "Aug 3 – Sept 1", formative: ["ET-O8"], summative: ["WW3"] },
];

export const calendar = {
  schoolYear: "SY 2026–2027",
  term: "Term 1",
  opening: "June 8–11, 2026 (opening activities)",
  classes: "June 15 – September 1, 2026",
  endOfTerm: "September 2–15, 2026 (end-of-term assessment)",
  summativeTests: [
    { label: "Summative Test 1", when: "End of Week 5 (July 10)", covers: "O1, O2, O3, O9", cap: "20 items max" },
    { label: "Summative Test 2", when: "End of Week 8 (July 31)", covers: "O5", cap: "20 items max" },
    { label: "Term Examination", when: "September 2–15", covers: "O1, O2, O3, O5, O9", cap: "40 items (Reference A, KS2)" },
  ],
};

// DO 015, s. 2026 component weights for Science, Key Stage 2, as summarized in Assignment 2 Part 3
// and in published summaries of the Order. Confirm against the official copy before submission.
export const weights = [
  { component: "Written Works (WW)", key: "WW", weight: 20, perTerm: "3 to 5", planned: "WW1, WW2, WW3" },
  { component: "Performance Tasks (PT)", key: "PT", weight: 50, perTerm: "2 to 3", planned: "PT1, PT2" },
  { component: "Examinations (EX)", key: "EX", weight: 30, perTerm: "2 STs + 1 TE", planned: "ST1, ST2, Term Exam" },
] as const;
