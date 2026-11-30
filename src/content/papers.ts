import type { Paper } from "@/lib/types";
import { SCHOOL_HEADER, mockExam } from "./mock-exam";

// Sources: Pernito_Online_Quiz.pdf, Pernito_Quiz_Sheet.pdf, Pernito_Exercise_Sheet.pdf (Assignment 3).
// Approved corrections (2026-11-30): Online Quiz item 1 option B (Q1) and Quiz Sheet item 7 stem (S1).
// WW2 and WW3 are new drafts written at the author's request to complete the Written Works.

export const onlineQuiz: Paper = {
  id: "online-quiz",
  header: SCHOOL_HEADER,
  title: "Science 5 – Quiz No. 1 (Online)",
  totalPoints: 10,
  generalDirections:
    "Read each item carefully, then choose or select the best answer. Part I (Items 1–5): Multiple choice. Part II (Items 6–10): True or False. Total: 10 points (1 point per item). You may answer only once, so check your answers before you submit. Good luck!",
  link: { label: "Online Quiz via Google Forms", href: "https://forms.gle/CyyLFzDTKBnTgCq47" },
  parts: [
    {
      title: "PART I. MULTIPLE CHOICE (5 points)",
      directions: "Choose the letter of the best answer.",
      items: [
        { kind: "mc", n: 1, stem: "Which material is most suitable for the handle of a cooking pot?", options: ["Metal, because it conducts heat well", "Wood, because it is a poor conductor of heat", "Glass, because it can be seen through", "Rubber, because it can be stretched easily"], answer: "B", fixed: "Option B's reason changed from “because it is used for making fire” to “because it is a poor conductor of heat” (approved correction Q1)." },
        { kind: "mc", n: 2, stem: "Mika wants to use an old can that once held strong chemical paint to plant vegetables. Why should she NOT use it?", options: ["The paint can release toxic chemicals directly into the plant soil.", "The paint can block healthy root growth due to its circular bottom.", "The paint can reflect excessive sunlight and dry out the vegetable stem.", "The paint can rust too quickly when exposed to daily plant watering."], answer: "A" },
        { kind: "mc", n: 3, stem: "Sam cut an apple in half and left it on the table. After a few minutes, the cut surface turned brown. What caused this change?", options: ["The cut surface lost all its water.", "The cut surface was cooled by the table.", "The cut surface reacted with oxygen in the air.", "The cut surface was covered by dust."], answer: "C" },
        { kind: "mc", n: 4, stem: "Mara left a chocolate bar near a hot stove. Soon it became soft and runny. What caused this change?", options: ["The oxygen in the room dissolved the chocolate.", "The heat from the stove melted the chocolate.", "The light in the kitchen cooled the chocolate.", "The cold air near the window melted the chocolate."], answer: "B" },
        { kind: "mc", n: 5, stem: "Rina brings her lunch in a washable container instead of buying food in disposable packaging every day. Which of the 5Rs does she practice?", options: ["Recycle and recover", "Repair and recycle", "Reduce and reuse", "Repair and recover"], answer: "C" },
      ],
    },
    {
      title: "PART II. TRUE OR FALSE (5 points)",
      directions: "Select TRUE if the statement is correct and FALSE if it is incorrect.",
      items: [
        { kind: "tf", n: 6, stem: "A material that is useful for one purpose can be unsafe for another purpose.", answer: "TRUE" },
        { kind: "tf", n: 7, stem: "An iron nail kept in a dry place with no air will rust.", answer: "FALSE" },
        { kind: "tf", n: 8, stem: "Using an empty glass jar as a pencil holder is an example of recycling.", answer: "FALSE" },
        { kind: "tf", n: 9, stem: "Buying a new notebook only after the old one is fully used is an example of reduce.", answer: "TRUE" },
        { kind: "tf", n: 10, stem: "Buying bigger garbage bins for every classroom is an effective way to reduce the amount of garbage a school produces.", answer: "FALSE" },
      ],
    },
  ],
};

export const quizSheet: Paper = {
  id: "quiz-sheet",
  header: SCHOOL_HEADER,
  title: "Science 5 – Quiz No. 2 (Sheet)",
  totalPoints: 12,
  parts: [
    {
      title: "PART I. COMPLETION (6 points)",
      directions:
        "Write the word or phrase that best completes each statement on the line provided. Write only one answer per blank. (1 point each)",
      items: [
        { kind: "completion", n: 1, stem: "A sponge is useful for wiping spills because it can easily ________ water.", answer: "absorb" },
        { kind: "completion", n: 2, stem: "The characteristics of a material, such as its hardness and flexibility, are called its ________.", answer: "properties" },
        { kind: "completion", n: 3, stem: "The reddish-brown coating that forms on iron exposed to oxygen and moisture is called ________.", answer: "rust" },
        { kind: "completion", n: 4, stem: "A candle flame covered by a glass jar goes out after a few seconds because the jar runs out of ________.", answer: "oxygen" },
        { kind: "completion", n: 5, stem: "Lito sewed the torn strap of his school bag instead of buying a new bag. This practice is called ________.", answer: "repair" },
        { kind: "completion", n: 6, stem: "Melting used plastic bottles to make new plastic products is an example of ________.", answer: "recycling" },
      ],
    },
    {
      title: "PART II. ESSAY (6 points)",
      directions:
        "Answer each question in complete sentences. Write your answer in the space provided. Each item is worth 2 points.",
      items: [
        {
          kind: "open", n: 7, points: 2,
          stem: "A raincoat is made of plastic, while a towel is made of cotton. Explain why each material suits its use. (2 pts.)",
          fixed: "The stem was cut off after “suits”; completed as “suits its use. (2 pts.)” to match the answer key (approved correction S1).",
          guide: [
            { score: "2 pts", criteria: "Names a suitable property for both materials and links each to its use (e.g., plastic is waterproof, so rain cannot soak through; cotton absorbs water, so it dries wet hands)." },
            { score: "1 pt", criteria: "Correct for one material only, or names properties without linking them to the use." },
            { score: "0 pts", criteria: "Incorrect, irrelevant, or no answer." },
          ],
        },
        {
          kind: "open", n: 8, points: 2,
          stem: "A metal bicycle was left in the rain for several weeks and became rusty. Explain what caused the rust, then suggest one way to protect the bicycle and tell why it works. (2 pts.)",
          guide: [
            { score: "2 pts", criteria: "Identifies oxygen (air) and moisture/water as the cause of rust, and gives a protection method with a valid reason (e.g., painting or oiling keeps air and water away from the metal; storing it indoors keeps it dry)." },
            { score: "1 pt", criteria: "Identifies only one cause, or gives a protection method without a valid reason." },
            { score: "0 pts", criteria: "Incorrect, irrelevant, or no answer." },
          ],
        },
        {
          kind: "open", n: 9, points: 2,
          stem: "Your barangay's weekly garbage includes many used plastic bags. Choose one of the 5Rs that you would apply to the plastic bags and explain how it helps manage waste. (2 pts.)",
          guide: [
            { score: "2 pts", criteria: "Chooses an appropriate R (e.g., reuse as trash bags or storage; reduce by bringing cloth bags; recycle into new products) and explains how it lessens waste." },
            { score: "1 pt", criteria: "Chooses an appropriate R but gives an incomplete or unclear explanation." },
            { score: "0 pts", criteria: "Incorrect, irrelevant, or no answer." },
          ],
        },
      ],
    },
  ],
};

export const exerciseSheet: Paper = {
  id: "exercise",
  header: SCHOOL_HEADER,
  title: "Science 5 – Exercise No. 1",
  totalPoints: 20,
  parts: [
    {
      title: "PART I. MATCHING TYPE (10 points)",
      directions:
        "Match each situation in Column A with the property or condition in Column B that best explains it. Write the letter of your answer on the line before each number. Each letter may be used only once. Two letters will not be used.",
      items: [
        {
          kind: "matching",
          pairs: [
            { n: 1, text: "A wooden handle stays cool while the metal pot attached to it is on a hot stove.", answer: "J" },
            { n: 2, text: "A raincoat keeps the wearer dry during a storm.", answer: "L" },
            { n: 3, text: "A glass window lets sunlight enter the room.", answer: "K" },
            { n: 4, text: "A towel quickly soaks up spilled water.", answer: "A" },
            { n: 5, text: "A rubber band returns to its shape after being stretched.", answer: "D" },
            { n: 6, text: "A peeled apple turns brown after being left in open air.", answer: "C" },
            { n: 7, text: "An iron gate becomes rusty during the rainy season.", answer: "I" },
            { n: 8, text: "A lit candle goes out when covered by a glass jar.", answer: "G" },
            { n: 9, text: "Margarine softens and melts in a hot pan.", answer: "B" },
            { n: 10, text: "A bottle of bleach carries a warning label because it can burn the skin.", answer: "F" },
          ],
          options: [
            { letter: "A", text: "Absorbs water" },
            { letter: "B", text: "Application of heat" },
            { letter: "C", text: "Exposure to oxygen" },
            { letter: "D", text: "Flexible" },
            { letter: "E", text: "Good conductor of electricity" },
            { letter: "F", text: "Harmful to health" },
            { letter: "G", text: "Lack of oxygen" },
            { letter: "H", text: "Magnetic" },
            { letter: "I", text: "Oxygen together with water" },
            { letter: "J", text: "Poor conductor of heat" },
            { letter: "K", text: "Transparent" },
            { letter: "L", text: "Waterproof" },
          ],
          unused: "E (good conductor of electricity) and H (magnetic)",
        },
      ],
    },
    {
      title: "PART II. SOLVING (10 points)",
      directions:
        "Solve each problem. Write the given, your solution, and your final answer with its unit on the space provided. Show your work for full or partial credit.",
      items: [
        { kind: "problem", n: 1, title: "Reduce (2 pts.)", stem: "A class of 30 pupils uses 2 sheets of paper per pupil each day, written on one side only.", parts: ["(a) How many sheets does the class use in 5 school days? (1 pt.)", "(b) If the pupils write on both sides, so they need only half as many sheets, how many sheets does the class save in 5 school days? (1 pt.)"], solution: ["(a) 30 pupils × 2 sheets = 60 sheets per day; 60 × 5 days = 300 sheets.", "(b) Half of 300 = 150 sheets used, so 300 − 150 = 150 sheets saved."], answers: ["(a) 300 sheets", "(b) 150 sheets"] },
        { kind: "problem", n: 2, title: "Reuse and Recycle (2 pts.)", stem: "A school collected 48 plastic bottles. One fourth of the bottles will be reused as plant pots. The rest will be sent for recycling.", parts: ["(a) How many bottles will be reused as plant pots? (1 pt.)", "(b) How many bottles will be sent for recycling? (1 pt.)"], solution: ["(a) 48 ÷ 4 = 12.", "(b) 48 − 12 = 36."], answers: ["(a) 12 bottles", "(b) 36 bottles"] },
        { kind: "problem", n: 3, title: "Waste Segregation (3 pts.)", stem: "A class collected 40 kg of waste in one week: 12 kg of paper, 10 kg of plastic, 14 kg of food scraps, and 4 kg of other waste. Paper and plastic are recyclable.", parts: ["(a) What is the total mass of recyclable waste? (1 pt.)", "(b) What percent of the total waste is recyclable? (1 pt.)", "(c) If all the recyclable waste is recycled, how many kilograms of waste remain for disposal? (1 pt.)"], solution: ["(a) 12 + 10 = 22 kg.", "(b) 22 ÷ 40 = 0.55 = 55%.", "(c) 40 − 22 = 18 kg."], answers: ["(a) 22 kg", "(b) 55%", "(c) 18 kg"] },
        { kind: "problem", n: 4, title: "Heat and Changes in Materials (3 pts.)", stem: "Water in a pan is at 30°C when it is placed on a stove. Its temperature rises by 10°C every minute. Water boils at 100°C.", parts: ["(a) What is the temperature of the water after 4 minutes? (1 pt.)", "(b) How many minutes will it take for the water to start boiling? (1 pt.)", "(c) What change happens to the water when it boils? (1 pt.)"], solution: ["(a) 4 × 10 = 40; 30 + 40 = 70.", "(b) 100 − 30 = 70; 70 ÷ 10 = 7.", "(c) Liquid water changes to gas (water vapor)."], answers: ["(a) 70°C", "(b) 7 minutes", "(c) Liquid to gas"] },
      ],
    },
  ],
};

export const wasteplan: Paper = {
  id: "waste-plan",
  header: SCHOOL_HEADER,
  title: "Science 5 – Written Work No. 2: Our Classroom Waste Plan",
  totalPoints: 6,
  parts: [
    {
      title: "WRITTEN RESPONSE (6 points)",
      directions:
        "Read the class waste data. Answer in complete sentences in your own words. This is done in class and handed in before you leave.",
      items: [
        { kind: "stimulus", title: "Our class waste in one week", table: { headers: ["Type of waste", "Mass (kg)"], rows: [["Paper", "12"], ["Plastic", "10"], ["Food scraps", "14"], ["Other waste", "4"], ["Total", "40"]] } },
        {
          kind: "open", n: 1, points: 6,
          stem: "Our classroom wants to send less waste to the dump. Write a short plan for the class.",
          subparts: [
            "a. Choose TWO different practices from the 5Rs (reduce, reuse, recycle, recover, repair). Name the type of waste each practice is for.",
            "b. For each practice, explain how it would lower the amount of waste our class throws away.",
          ],
          guideTitle: "Scoring guide – Objective 6 (3 points per practice)",
          guide: [
            { score: "3 pts", criteria: "Names an appropriate 5R practice for a waste type in the table and explains clearly how it lowers the class's waste (for example, writing on both sides of paper halves the sheets used)." },
            { score: "2 pts", criteria: "Names an appropriate practice, but the explanation is unclear or does not say how waste is lowered." },
            { score: "1 pt", criteria: "Names an appropriate practice with no explanation." },
            { score: "0 pts", criteria: "No appropriate practice." },
          ],
        },
      ],
    },
  ],
};

export const materialsJustification: Paper = {
  id: "materials-justification",
  header: SCHOOL_HEADER,
  title: "Science 5 – Written Work No. 3: Why These Materials?",
  totalPoints: 6,
  parts: [
    {
      title: "WRITTEN RESPONSE (6 points)",
      directions:
        "Write this on your own after your group's design sheet is approved. Use complete sentences.",
      items: [
        {
          kind: "open", n: 1, points: 6,
          stem: "Choose TWO materials your group will use in your product. For each material, write one paragraph that answers all three questions.",
          subparts: [
            "a. What property does this material have?",
            "b. How does that property help your product do its job?",
            "c. Which other material would be worse for that part, and why?",
          ],
          guideTitle: "Scoring guide – Objective 8 (3 points per material)",
          guide: [
            { score: "1 pt", criteria: "Names a correct property of the material (for example, waterproof, strong, light, flexible)." },
            { score: "1 pt", criteria: "Links the property to the product's intended use." },
            { score: "1 pt", criteria: "Names a less suitable material and gives a property-based reason." },
            { score: "0 pts", criteria: "No correct response for that part." },
          ],
        },
      ],
    },
  ],
};

export const papers: Record<string, Paper> = {
  [mockExam.id]: mockExam,
  [onlineQuiz.id]: onlineQuiz,
  [quizSheet.id]: quizSheet,
  [exerciseSheet.id]: exerciseSheet,
  [wasteplan.id]: wasteplan,
  [materialsJustification.id]: materialsJustification,
};
