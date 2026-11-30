// Introduction content. The author's own words are kept; the philosophy and hero text are drafts the
// author asked for on 2026-11-30 and can edit here.

export const author = {
  name: "Laydee Graceth R. Pernito",
  program: "BS Computer Science",
  course: "EDUC 144: Assessment of Learning",
  photo: "", // e.g. "/images/laydee.jpg" once the photo is added to public/images/
};

export const portfolio = {
  title: "Assessment Portfolio",
  subject: "Grade 5 Science",
  term: "Term 1, SY 2026–2027",
  school: "Bolbok Elementary School, Lipa City",
};

export const hero =
  "Hello! I'm Laydee Graceth R. Pernito. I'm a BS Computer Science student, and EDUC 144 opened the door to a teacher's world for me. I'm used to writing programs that computers follow. This semester I learned to write plans that people grow from. This portfolio is my Grade 5 Science term, built the way I would build software: start from the requirements, test early and often, and ship something real.";

export const journey = [
  "Experiencing EDUC 144 opened my mind to how teachers actually work. The course also helped me with my undergraduate seminar and my Special Problem. As a computer science student, I never really saw myself as a good teacher, but this course showed me how I can design good plans and assessments to nurture and teach my students.",
];

export const assessmentGrowth = [
  "My first Table of Specifications had 50 items over 12 days and even included an objective I had already routed to a performance task. Building the final version taught me to read the item total from Reference A (40 items for Key Stage 2) instead of deriving it, to keep performance objectives out of the exam, and to write a narrower analysis objective (O9) so the exam's higher-order items trace back to something I actually planned to teach.",
  "Routing each objective with the five rules changed how I see a test. An exam can only show that learners know how; a performance task shows that they can. That is why this term has two performance tasks and three written works beside the term examination, and why my quizzes and exit tickets stay ungraded.",
];

export const philosophyLead =
  "I come to teaching as a computer scientist, and I believe learning works the way good software is built: it starts from clear requirements, improves through honest feedback, and proves itself when it runs in the real world.";

export const beliefs = [
  { n: 1, title: "Write the test before the code.", body: "I decide what evidence of learning looks like before I plan a lesson. Every objective has a Condition and a Degree, so I know what “done” means.", shows: "Term Assessment Plan, Table of Specifications", href: "/tap" },
  { n: 2, title: "Debug early, debug often.", body: "Mistakes during learning are bugs to fix, not marks to lose. Formative checks are ungraded so learners can show me what they don't know yet.", shows: "Quizzes, Exit Tickets", href: "/exit-tickets" },
  { n: 3, title: "Ship something real.", body: "Learners show what they can do by building for a real user, the way a program is only finished when someone can use it.", shows: "Performance Tasks", href: "/performance-task" },
  { n: 4, title: "Same input, same output.", body: "Fair assessment gives the same score for the same answer, whoever checks it. Keys, scoring guides and analytic rubrics make that possible.", shows: "Mock exam scoring guides, rubrics", href: "/mock-exam" },
];

export const haikuCloser =
  "My haiku says it best: Original, raw / Solving for the living world / True voice leaves a mark. I want my learners' work to be their own, to solve real problems in the living world around them, and to leave a mark in their own voice.";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/introduction", label: "Introduction" },
  { href: "/tap", label: "Term Assessment Plan" },
  { href: "/quizzes", label: "Quizzes", group: "Assessments" },
  { href: "/assignments", label: "Assignments & Exercises", group: "Assessments" },
  { href: "/exit-tickets", label: "Exit Tickets", group: "Assessments" },
  { href: "/performance-task", label: "Performance Tasks", group: "Assessments" },
  { href: "/tos", label: "Table of Specifications" },
  { href: "/mock-exam", label: "Mock Exam" },
  { href: "/appendix", label: "Appendix" },
  { href: "/ai-use", label: "AI Use Note" },
] as const;
