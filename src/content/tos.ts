// Source: Pernito_Final_TOS_Grade5_Science.pdf (final). Content and calculations preserved.

export const tosDecisions: [string, string][] = [
  ["Learning area", "Science"],
  ["Grade level", "Grade 5"],
  ["Key Stage", "KS2"],
  ["Term", "First Quarter (Term 1)"],
  ["Items in the term examination (Reference A)", "40 items (KS2), worth 50 points in total"],
  ["Length of one class period", "1 hour"],
  ["Unit used for time allotment", "Days (instructional days for the examination-routed objectives; 10 days in total)"],
];

export type TosRow = {
  objective: string; // label as written in the TOS
  objectiveId: string;
  competency: string;
  abcd: string;
  days: number;
  percent: string;
  items: number;
  lines: { type: string; items: number; points: string; level: string; itemNos: string }[];
};

export const tosRows: TosRow[] = [
  {
    objective: "Objective 1",
    objectiveId: "O1",
    competency: "S5MT-Ia-b-1: Use the properties of materials whether they are useful or harmful.",
    abcd: "(A) Grade 5 learners will (B) identify whether common materials are useful or harmful (C) when given examples of materials and their properties (D) with at least 4 out of 5 examples correctly classified.",
    days: 2, percent: "20%", items: 8,
    lines: [
      { type: "Multiple Choice", items: 4, points: "4", level: "LOTS (Understanding)", itemNos: "I. 1–4" },
      { type: "True or False", items: 2, points: "2", level: "LOTS (Understanding)", itemNos: "II. 21–22" },
      { type: "Matching", items: 1, points: "1", level: "LOTS (Understanding)", itemNos: "III. 29" },
      { type: "Constructed Response", items: 1, points: "3 (3 each)", level: "LOTS (Understanding)", itemNos: "IV. 36" },
    ],
  },
  {
    objective: "Objective 2",
    objectiveId: "O2",
    competency: "S5MT-Ia-b-1: Use the properties of materials whether they are useful or harmful.",
    abcd: "(A) Grade 5 learners will (B) determine the suitability of a material for a particular purpose (C) when presented with different materials and their properties (D) by correctly selecting an appropriate material in at least 4 out of 5 situations.",
    days: 2, percent: "20%", items: 8,
    lines: [
      { type: "Multiple Choice", items: 4, points: "4", level: "LOTS (Applying)", itemNos: "I. 5–8" },
      { type: "True or False", items: 2, points: "2", level: "LOTS (Applying)", itemNos: "II. 23–24" },
      { type: "Matching", items: 1, points: "1", level: "LOTS (Applying)", itemNos: "III. 30" },
      { type: "Constructed Response", items: 1, points: "3 (3 each)", level: "LOTS (Applying)", itemNos: "IV. 37" },
    ],
  },
  {
    objective: "Objective 3",
    objectiveId: "O3",
    competency: "S5MT-Ic-d-2: Investigate changes that happen in materials under the presence or lack of oxygen and application of heat.",
    abcd: "(A) Grade 5 learners will (B) describe changes that occur in materials (C) when given examples involving exposure to oxygen or heat (D) by correctly explaining at least 4 out of 5 situations.",
    days: 1, percent: "10%", items: 4,
    lines: [
      { type: "Multiple Choice", items: 2, points: "2", level: "LOTS (Understanding)", itemNos: "I. 9–10" },
      { type: "True or False", items: 1, points: "1", level: "LOTS (Understanding)", itemNos: "II. 25" },
      { type: "Matching", items: 1, points: "1", level: "LOTS (Understanding)", itemNos: "III. 31" },
    ],
  },
  {
    objective: "Objective 9 (new)",
    objectiveId: "O9",
    competency: "S5MT-Ic-d-2: Investigate changes that happen in materials under the presence or lack of oxygen and application of heat.",
    abcd: "(A) Grade 5 learners will (B) analyze the results of a simple investigation to identify the condition (oxygen, moisture or heat) responsible for a change in a material (C) when given a written description, table or picture of an unfamiliar set-up and its results (D) correctly in at least 3 out of 4 cases.",
    days: 1, percent: "10%", items: 4,
    lines: [
      { type: "Multiple Choice", items: 3, points: "3", level: "HOTS (Analyzing)", itemNos: "I. 11–13" },
      { type: "Constructed Response", items: 1, points: "3 (3 each)", level: "HOTS (Analyzing)", itemNos: "IV. 38" },
    ],
  },
  {
    objective: "Objective 5",
    objectiveId: "O5",
    competency: "S5MT-Ie-g-3: Recognize the importance of recycle, reduce, reuse, recover and repair in waste management.",
    abcd: "(A) Grade 5 learners will (B) identify appropriate practices under the 5Rs (C) when presented with common waste-management situations (D) by correctly identifying at least 4 out of 5 practices.",
    days: 4, percent: "40%", items: 16,
    lines: [
      { type: "Multiple Choice", items: 7, points: "7", level: "LOTS (Understanding)", itemNos: "I. 14–20" },
      { type: "True or False", items: 3, points: "3", level: "LOTS (Understanding)", itemNos: "II. 26–28" },
      { type: "Matching", items: 4, points: "4", level: "LOTS (Understanding)", itemNos: "III. 32–35" },
      { type: "Constructed Response", items: 2, points: "6 (3 each)", level: "LOTS (Understanding)", itemNos: "IV. 39–40" },
    ],
  },
];

export const tosTotal = {
  days: 10, percent: "100%", items: 40, types: "4 test types", itemsPerType: 40, points: 50,
  levels: "LOTS 36 items / 44 pts; HOTS 4 items / 6 pts", itemNos: "1–40",
};

export const tosNote =
  "Note: Objectives 4 and 7 are routed to Performance Tasks, and Objectives 6 and 8 to Written Works, so they are not in this table. Objective 9 is a narrower examination objective written from S5MT-Ic-d-2, following the worked example in Part 3, while Objective 4 (the hands-on investigation) stays in PT.";

export const tosAllocation = [
  "Number of items = (days for the objective ÷ 10 total days) × 40 items. Each share divides evenly, so no rounding was needed: 2 days → 8 items, 1 day → 4 items, 4 days → 16 items.",
  "Points = items × points per item. Selected-response items (Parts I to III) are worth 1 point each. Constructed-response items (Part IV) are worth 3 points each and are scored with the analytic scoring guides in the answer key.",
];

export const tosByType = [
  ["Part I. Multiple Choice", "1–20", "20", "1", "20"],
  ["Part II. True or False", "21–28", "8", "1", "8"],
  ["Part III. Matching", "29–35", "7", "1", "7"],
  ["Part IV. Constructed Response", "36–40", "5", "3", "15"],
  ["TOTAL", "1–40", "40", "", "50"],
];
