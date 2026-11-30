// Exit-ticket and performance-task bodies. Drafts were written at the author's request (2026-11-30)
// and approved for inclusion; PT2 builds on the author's handwritten Project Doc.

export const featuredHaiku = {
  lines: ["Original, raw", "Solving for the living world", "True voice leaves a mark"],
  note: "A haiku I wrote as my own exit ticket when our class made haiku. It is my favourite, so it opens this page.",
};

export type Decision = { evidence: string; decision: "Move on" | "Regroup" | "Reteach" | "Additional practice"; next: string };

export type ExitTicket = {
  id: string;
  lesson: string;
  time: string;
  prompt: string[];
  model?: string[];
  check: string[];
  decisions: Decision[];
};

export const exitTickets: ExitTicket[] = [
  {
    id: "ET-O3",
    lesson: "Week 3: changes in materials with oxygen, water or heat (iron nail, cut apple, melting wax)",
    time: "3–5 minutes",
    prompt: [
      "Write a haiku about ONE change you saw today.",
      "Line 1 (5 syllables): the material",
      "Line 2 (7 syllables): what happened to it",
      "Line 3 (5 syllables): what caused it (oxygen, water or heat)",
      "If counting syllables is hard, three short lines are fine. The science counts, not the syllables.",
    ],
    model: ["Candle wax so firm", "Turns soft and drips down the side", "Heat from the small flame"],
    check: ["Names a material", "Describes the change correctly", "Names the correct cause"],
    decisions: [
      { evidence: "80% or more have all three checks", decision: "Move on", next: "Start O9: compare set-ups to find which condition caused a change." },
      { evidence: "Most describe the change but name the wrong cause (e.g., “heat” for rust)", decision: "Regroup", next: "A 10-minute small group sorts picture cards by cause (oxygen, water, heat) while the rest start the O9 warm-up." },
      { evidence: "Fewer than 50% have all three", decision: "Reteach", next: "Side-by-side demo: nail in a dry jar vs a wet jar, apple slice covered vs exposed, then a new ticket." },
      { evidence: "A few learners miss the material or the change", decision: "Additional practice", next: "Matching cards like Exercise No. 1, items 6–9." },
    ],
  },
  {
    id: "ET-O9",
    lesson: "Week 5: analyzing simple investigations",
    time: "2 minutes",
    prompt: [
      "Look at the two jars. Jar 1: an iron nail in a jar with damp cotton, lid open. Jar 2: an iron nail in a jar with dry cotton, lid open. After a week, only the nail in Jar 1 is rusty.",
      "1. Which condition caused the rust?",
      "2. What evidence tells you?",
    ],
    check: ["Names moisture/water as the condition", "Uses the different results of the two jars as evidence"],
    decisions: [
      { evidence: "80% or more get both", decision: "Move on", next: "Summative Test 1 as planned." },
      { evidence: "Correct condition but no evidence", decision: "Additional practice", next: "Two more paired set-ups with a “because Jar __ …” sentence frame." },
      { evidence: "Fewer than 80% name the condition", decision: "Regroup", next: "Small group spots the one thing that is different between pairs of pictures before ST1." },
    ],
  },
  {
    id: "ET-O4",
    lesson: "Week 4: before PT1 (Browning Detectives)",
    time: "3 minutes",
    prompt: ["Which apple slice will turn brown first: open to air, sealed in a bag, or open to air in a warm place?", "Why do you think so?"],
    check: ["Makes a clear prediction", "Gives a reason using air (oxygen) or heat"],
    decisions: [
      { evidence: "Most reasons mention air or heat", decision: "Move on", next: "Start PT1 set-ups." },
      { evidence: "Many reasons mention light or colour", decision: "Reteach", next: "Five-minute recap of what oxygen and heat do before set-up." },
    ],
  },
  {
    id: "ET-O6",
    lesson: "Week 7: how the 5Rs manage waste",
    time: "3–5 minutes",
    prompt: ["Line 1 (5): a waste item", "Line 2 (7): the R you would use", "Line 3 (5): how it helps"],
    check: ["Names a waste item", "Chooses a suitable R", "Says how it lowers waste"],
    decisions: [
      { evidence: "80% or more have all three", decision: "Move on", next: "Assign WW2 (Our Classroom Waste Plan)." },
      { evidence: "Suitable R but no reason", decision: "Additional practice", next: "Pair talk with the frame “This lowers our waste because …” before WW2." },
      { evidence: "R does not fit the item", decision: "Reteach", next: "Sort real classroom waste into the 5Rs together." },
    ],
  },
  {
    id: "ET-O7",
    lesson: "Week 9: design-sheet approval for PT2",
    time: "5 minutes per group",
    prompt: ["Is every material on the list and recyclable?", "Can it be made with simple tools?", "Is the user and the use clear?"],
    check: ["Feasible", "Materials named", "Use stated"],
    decisions: [
      { evidence: "All three met", decision: "Move on", next: "Approve and start building." },
      { evidence: "One or two not met", decision: "Additional practice", next: "Group revises the sheet and returns within the period." },
    ],
  },
  {
    id: "ET-O8",
    lesson: "Week 10: draft justifications for WW3",
    time: "5 minutes",
    prompt: ["Read your partner's draft.", "Tick: a property is named.", "Tick: the property is linked to the product's use."],
    check: ["Property named", "Linked to the use"],
    decisions: [
      { evidence: "Most drafts have both ticks", decision: "Move on", next: "Write the final WW3." },
      { evidence: "Many lack the link to the use", decision: "Reteach", next: "Model one strong and one weak paragraph, then revise." },
    ],
  },
];

export type RubricRow = { criterion: string; trait: string; weight: number; levels: [string, string, string, string] };

export type PerformanceTask = {
  id: string;
  overview: [string, string][];
  instructions: string[];
  requirements?: string;
  materials?: { allowed: string; notAllowed?: string };
  outputs: string[];
  safety: string;
  rubric: RubricRow[];
  example: string;
  measures: string;
  changes?: [string, string, string][];
};

export const performanceTasks: PerformanceTask[] = [
  {
    id: "PT1",
    overview: [
      ["Entry", "O4 · S5MT-Ic-d-2 · Analyzing (HOTS) · Summative PT"],
      ["Goal", "Find out which condition makes a cut apple turn brown faster: air or warmth."],
      ["Role", "Science detectives on an investigation team"],
      ["Audience", "Classmates, who compare results across teams"],
      ["Situation", "Families often wonder why sliced fruit turns brown in lunch boxes. Each team tests it."],
      ["Product", "A results table with drawings and a written conclusion"],
      ["Group size", "Groups of 5"],
      ["Time", "One 1-hour session (Week 4)"],
    ],
    instructions: [
      "Set up three apple slices cut at the same time from the same apple: A open to air at room temperature; B sealed in a zip bag with the air pressed out; C open to air in a warm (not hot) place.",
      "Change only one condition between A and B, and only one between A and C. Keep the slice size the same.",
      "Observe at 0, 15 and 30 minutes. Draw each slice and describe its colour in your table.",
      "Write your conclusion: which condition made browning faster, and which observations prove it.",
      "Share your results with one other team and compare.",
    ],
    outputs: ["Results table with drawings at 0, 15 and 30 minutes", "Written conclusion with evidence"],
    safety: "Pass/fail before scoring: the teacher cuts the apples; warm places are below 50°C; no tasting.",
    rubric: [
      { criterion: "Fair test", trait: "Only one condition changes between compared set-ups", weight: 25, levels: ["A–B differ only in air and A–C only in warmth; slice size and timing are kept the same", "Set-ups are fair, with one small difference not controlled (e.g., slice size)", "Two conditions change between compared set-ups", "Set-ups cannot be compared"] },
      { criterion: "Recording observations", trait: "Complete and accurate observation record", weight: 25, levels: ["All three slices recorded at all three times, with drawings and colour words", "One observation missing or unclear", "Several observations missing", "No usable record"] },
      { criterion: "Conclusion from evidence", trait: "Identifies the responsible condition using the team's own data", weight: 35, levels: ["Names air (oxygen) and warmth correctly and cites the matching observations for each", "Names the conditions correctly but cites evidence for only one", "Names a condition without evidence, or the conclusion contradicts the data", "No conclusion"] },
      { criterion: "Procedure", trait: "Follows the steps and timing", weight: 15, levels: ["Follows all steps and observes on time", "One step or time missed", "Several steps or times missed", "Procedure not followed"] },
    ],
    example: "Levels 4, 3, 4, 3 give 25 + 18.75 + 35 + 11.25 = 90 points.",
    measures: "O4 asks learners to investigate how oxygen and heat affect materials. Building the set-ups, observing and concluding from their own data shows the investigation itself, which an exam item cannot.",
  },
  {
    id: "PT2",
    overview: [
      ["Entry", "O7 · S5MT-Ih-i-4 · Creating (HOTS) · Summative PT"],
      ["Objective", "Grade 5 learners will design a useful product using recyclable materials when provided with a selection of locally available recyclable materials by producing a feasible design that identifies the material and its intended use."],
      ["Performance standard", "Learners use local, recyclable solid and/or liquid materials in making useful products."],
      ["Goal", "Design and make one original, useful product from local recyclable materials that can be used at home or in school."],
      ["Role", "Product designers on a class “Eco-Design Team”"],
      ["Audience", "Classmates and the teacher, who try the product during the presentation"],
      ["Situation", "The class collected recyclable waste during the 5R lessons. Instead of throwing it away, each team turns some of it into something the class or a household can use."],
      ["Products", "(1) Design sheet approved by the teacher before building · (2) the finished product · (3) a 3-minute group oral presentation"],
      ["Group size", "Groups of 5"],
      ["Time", "1 session to plan, 2 sessions to build, 1 session to present (Weeks 9–12)"],
    ],
    instructions: [
      "With your group of 5, read the material list. Choose at least two recyclable materials from it.",
      "Fill in the design sheet: product name, who will use it and where, a labelled sketch, each material and the property that makes it right for its part, the tools you will use and your steps.",
      "Show your design sheet to your teacher. Start building only after your teacher approves it.",
      "Build your product using simple tools only: scissors, glue, tape, string, a ruler. Your teacher will handle any cutter.",
      "Test your product. Use it five times the way it is meant to be used and fix anything that breaks.",
      "Present your product in 3 minutes. Every member explains one part: the problem it solves, the materials and their properties, how it was made, the test, or what you would improve.",
    ],
    requirements: "Your product must be original (not a copy of a sample), useful at home or in school, safe and durable to use, and possible to make with simple tools.",
    materials: {
      allowed: "Plastic bottles and caps, cardboard boxes, egg trays, used plastic food containers, old newspapers and magazines, scrap cloth, tin cans with edges taped by the teacher, coconut shells or husks.",
      notAllowed: "Glass, sharp metal, and any container that held chemicals or paint.",
    },
    outputs: ["Approved design sheet", "Finished product", "3-minute group presentation"],
    safety: "Pass/fail before scoring: no sharp edges, no loose small parts and no harmful residue. A product that fails is fixed and checked again before it is scored.",
    rubric: [
      { criterion: "Material choice", trait: "Suitability of each material's properties for its part", weight: 30, levels: ["Every material is recyclable and from the list, and the design sheet names the property that suits each one to its part (e.g., “bottle: waterproof, holds soil and water”)", "All materials are recyclable; the suiting property is named for most but not all", "At least one material is unsuitable for its part (e.g., paper where it gets wet), or no properties are named", "Mostly new or non-recyclable materials are used"] },
      { criterion: "Usefulness", trait: "Product does its stated job", weight: 25, levels: ["Does its stated job at home or school in all five test uses, without help", "Does its job, with one small problem (e.g., needs to be held steady)", "Does its job only part of the time (e.g., tips over when filled)", "Does not do its job, or no use is stated"] },
      { criterion: "Design plan", trait: "Feasibility of the design sheet", weight: 20, levels: ["Labelled sketch, materials with properties, user and use, and steps are all present; the built product matches the plan", "All parts present; product mostly matches, and changes are explained", "One or two parts missing, or the product differs from the plan without explanation", "Sheet mostly blank or not approved before building"] },
      { criterion: "Originality", trait: "Newness of the idea or use", weight: 15, levels: ["The idea or use differs from the class samples and the other groups, and the team can say what is new", "A common idea with at least one new feature the team thought of", "A close copy of a sample or common idea with surface changes only (e.g., colour)", "A direct copy of a sample"] },
      { criterion: "Durability", trait: "Holds up in use", weight: 10, levels: ["No parts loosen or break during the five test uses", "One small part loosens but the product still works", "Parts fall off during testing and need repair", "Falls apart before or during the first test use"] },
    ],
    example: "Levels 4, 3, 3, 2, 4 give 30 + 18.75 + 15 + 7.5 + 10 = 81.25 points.",
    measures: "O7's Degree asks for “a feasible design that identifies the material and its intended use.” The design sheet shows the design and the named materials, the five-use test shows usefulness, and the presentation lets me hear the reasoning. Presentation skill itself is not scored because O7 does not ask for it. This task is scored in Science only; it is not an integrative task.",
    changes: [
      ["Material choice", "Kept, now scored on properties", "Matches the Degree of O7: “identifies the material”"],
      ["Usefulness", "Kept, scored through a five-use test", "Makes “useful” observable"],
      ["Originality", "Kept", "—"],
      ["Creativity", "Merged into Originality; replaced by Design plan", "The two overlapped; O7 asks for a “feasible design”"],
      ["(new) Durability and Safety check", "Added from my own instructions (“safe and durable”)", "Split so each trait is scored once"],
    ],
  },
];
