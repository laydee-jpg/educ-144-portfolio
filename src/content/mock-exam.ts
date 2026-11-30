import type { Paper } from "@/lib/types";

// Source: Pernito_Final_Mock_Exam_Grade5_Science_Final_Submission.pdf (final approved version).
// Numbering, choices, tables and directions are preserved. Two corrections approved by the author on
// 2026-11-30 are applied and marked with `fixed`: item 9 option D and the Set-up B/C results for item 38.

export const SCHOOL_HEADER = [
  "REGION IV-A CALABARZON",
  "SCHOOLS DIVISION OF LIPA CITY",
  "BOLBOK ELEMENTARY SCHOOL",
  "LIPA CITY",
];

export const mockExam: Paper = {
  id: "mock-exam",
  header: SCHOOL_HEADER,
  title: "SCIENCE 5",
  subtitle: "First Quarter Mock Examination",
  totalPoints: 50,
  generalDirections:
    "Read each item carefully and follow the directions for each part. Write your answers clearly and neatly. Do not leave any item unanswered.",
  preparedBy: "Laydee Graceth R. Pernito",
  parts: [
    {
      title: "PART I. MULTIPLE CHOICE (20 points)",
      directions:
        "Read each item carefully. Choose the letter of the best answer and write the capital letter on the blank before the number. Each correct answer is worth 1 point.",
      items: [
        { kind: "mc", n: 1, stem: "During a school activity, Carlo uses a pair of scissors to cut colored paper. Which statement best describes the scissors in this situation?", options: ["Harmful because metal is heavy", "Harmful because scissors can become rusty", "Useful because scissors are made of plastic", "Useful because their sharp edges can cut paper"], answer: "D" },
        { kind: "mc", n: 2, stem: "Which material is NOT useful for the purpose described?", options: ["A cotton cloth is used to wipe a wet table.", "A paper bag is used to carry wet vegetables.", "A metal spoon is used to stir soup.", "A plastic bottle is used to store drinking water."], answer: "B" },
        { kind: "mc", n: 3, stem: "Plastic is used in many things. In which situation is plastic harmful because of how it is used?", options: ["A plastic container holds drinking water.", "A plastic ruler is used to measure a notebook.", "A plastic chair is used for sitting.", "A plastic bag is thrown into a river and blocks the waterway."], answer: "D" },
        { kind: "mc", n: 4, stem: "Which situation shows the useful property of a material?", options: ["A glass bottle breaks and causes injury.", "A plastic container is used to store water.", "A rusty nail scratches a child.", "A sharp piece of metal cuts someone."], answer: "B" },
        { kind: "mc", n: 5, stem: "Which material would generally be the most suitable for a raincoat?", options: ["Tissue paper", "Waterproof fabric", "Uncoated cardboard", "Thin newspaper"], answer: "B" },
        { kind: "mc", n: 6, stem: "Which statement best explains why a material's properties matter when choosing a material for a task?", options: ["Properties help determine whether the material is suitable and safe.", "Materials with the same color have the same uses.", "A material's weight determines its strength and durability.", "Materials that look alike have the same properties."], answer: "A" },
        { kind: "mc", n: 7, stem: "A school is replacing a broken classroom window. Which material is most suitable because it allows learners to see through it?", options: ["Cardboard", "Wood", "Rubber", "Glass"], answer: "D" },
        { kind: "mc", n: 8, stem: "A learner wants to use tissue paper to carry a small amount of water. Why is tissue paper not suitable for this purpose?", options: ["It can be folded into different shapes.", "It is light enough to be carried easily.", "It allows light to pass through it.", "It absorbs water and becomes weak when wet."], answer: "D" },
        { kind: "mc", n: 9, stem: "A student leaves a metal spoon outside in a place where it is exposed to air and moisture. After several days, the spoon begins to rust. What most likely caused the change?", options: ["The spoon was kept in a place with oxygen but no moisture.", "The spoon was exposed to both oxygen and moisture.", "The spoon was kept in a dry place without oxygen.", "The spoon was kept in a container with moisture but without oxygen."], answer: "B", fixed: "Option D changed from “The nail” to “The spoon” to match the stem (approved correction M2)." },
        { kind: "mc", n: 10, stem: "Which change happens when an ice cube is left on a plate at room temperature?", options: ["It melts and becomes liquid water.", "It becomes colder and turns into more ice.", "It disappears and becomes water vapor without melting.", "It becomes warmer and turns directly into water vapor."], answer: "A" },
        { kind: "stimulus", title: "For Items 11 and 12: What happens to a candle flame?", intro: "A learner set up three candles in glass jars.", table: { headers: ["Set-up", "Condition", "Result"], rows: [["A", "A small candle is placed inside a glass jar with its lid open.", "The candle continues to burn."], ["B", "The same small candle is placed inside the same glass jar with its lid tightly sealed.", "The flame goes out after a short time."], ["C", "A larger candle is placed inside the same glass jar with its lid open.", "The candle continues to burn."]] } },
        { kind: "mc", n: 11, stem: "What condition most likely caused the candle flame in Set-up B to go out?", options: ["The flame used up the available oxygen inside the jar.", "The trapped heat inside the jar made the flame stop.", "The candle wax was completely used up in a short time.", "The glass jar prevented the candle from receiving sunlight."], answer: "A" },
        { kind: "mc", n: 12, stem: "Which pair of set-ups differs only in the supply of air?", options: ["Set-ups A and B", "Set-ups A and C", "Set-ups B and C", "All three set-ups"], answer: "A" },
        { kind: "stimulus", title: "For Item 13:", intro: "A learner placed three equal pieces of butter in different locations. The results are shown below.", table: { headers: ["Set-up", "Conditions", "Result"], rows: [["A", "Warm and bright", "Butter melted"], ["B", "Warm and dark", "Butter melted"], ["C", "Cool and bright", "Butter remained solid"]] } },
        { kind: "mc", n: 13, stem: "Which condition was most likely responsible for the butter melting?", options: ["Warmth", "Light", "Moisture", "Oxygen"], answer: "A" },
        { kind: "mc", n: 14, stem: "Which action best demonstrates reduce in waste management?", options: ["Sending used cans to a recycling center", "Buying only the things that are needed", "Turning an old bottle into a plant holder", "Repairing a broken chair"], answer: "B" },
        { kind: "mc", n: 15, stem: "After a school activity, Loraine has an empty glass jar that is still clean and in good condition. Instead of throwing it away, she uses it to store her collection of buttons. Which 5R practice does Loraine demonstrate?", options: ["Reduce", "Reuse", "Recycle", "Recover"], answer: "B" },
        { kind: "mc", n: 16, stem: "Teacher Ana assigned her students a project about the 5Rs. Which action demonstrates recycle?", options: ["Turning used paper into new paper products", "Using the blank side of paper for notes", "Printing only the pages needed for a lesson", "Collecting waste to produce energy at a proper facility"], answer: "A" },
        { kind: "mc", n: 17, stem: "Lito's classroom chair has a loose leg. Which action best demonstrates repair?", options: ["Using the chair as a shelf for books", "Sending the chair to a facility to recover energy", "Fixing the loose leg so the chair can be used again", "Processing the chair's wood into a new product"], answer: "C" },
        { kind: "mc", n: 18, stem: "During a community clean-up, the volunteers found an old electronic device that was no longer working. They brought it to a proper facility so that useful materials and components could be collected from it. Which 5R practice does this situation demonstrate?", options: ["Reduce", "Reuse", "Recover", "Repair"], answer: "C" },
        { kind: "mc", n: 19, stem: "Ana wants to reduce the amount of waste produced in her classroom. Which action would be most effective?", options: ["Place clean paper in a recycling bin after class.", "Use a new sheet for each short classroom activity.", "Write on the back of used sheets for practice.", "Keep paper waste in a labeled bin for collection."], answer: "C" },
        { kind: "mc", n: 20, stem: "Which situation is an example of reuse rather than recycling?", options: ["A learner sends used plastic bottles to a facility that processes them into new plastic products.", "A learner melts old crayons and molds them into new crayons.", "A learner cuts an old T-shirt into strips and braids them into a jump rope.", "A learner collects used paper to be processed into new sheets."], answer: "C" },
      ],
    },
    {
      title: "PART II. TRUE OR FALSE (8 points)",
      directions:
        "Write TRUE on the blank if the statement is correct and FALSE if it is incorrect. Each correct answer is worth 1 point.",
      items: [
        { kind: "tf", n: 21, stem: "A glass bottle with a small crack is safe to use for drinking because glass is hard.", answer: "FALSE" },
        { kind: "tf", n: 22, stem: "A metal spoon is harmful to use for stirring soup because metal is strong and durable.", answer: "FALSE" },
        { kind: "tf", n: 23, stem: "The properties of a material help determine whether it is suitable for a particular use.", answer: "TRUE" },
        { kind: "tf", n: 24, stem: "Wool is a suitable material for making a blanket because it helps keep the body warm.", answer: "TRUE" },
        { kind: "tf", n: 25, stem: "Oxygen can contribute to changes that occur in some materials.", answer: "TRUE" },
        { kind: "tf", n: 26, stem: "A student uses both sides of a sheet of paper before putting it in the recycling bin. This helps reduce waste.", answer: "TRUE" },
        { kind: "tf", n: 27, stem: "Repairing a broken item can help reduce the amount of waste produced.", answer: "TRUE" },
        { kind: "tf", n: 28, stem: "A broken plastic chair can be recycled by using it as a plant stand without changing its form.", answer: "FALSE" },
      ],
    },
    {
      title: "PART III. MATCHING TYPE (7 points)",
      directions:
        "Match each description in Column A with the correct term in Column B. Write the letter of the term on the blank before the number. Use each letter only once. Two letters will not be used. Each correct answer is worth 1 point.",
      items: [
        {
          kind: "matching",
          pairs: [
            { n: 29, text: "A characteristic of a material that determines how it can be used", answer: "C" },
            { n: 30, text: "Choosing materials based on their suitability and safety for a particular purpose", answer: "A" },
            { n: 31, text: "A condition that can cause changes in materials", answer: "B" },
            { n: 32, text: "Using fewer materials to minimize waste", answer: "F" },
            { n: 33, text: "Using an item again instead of throwing it away", answer: "H" },
            { n: 34, text: "Processing used materials to make new products", answer: "E" },
            { n: 35, text: "Obtaining useful materials or resources from discarded items", answer: "D" },
          ],
          options: [
            { letter: "A", text: "Appropriate material selection" },
            { letter: "B", text: "Heat" },
            { letter: "C", text: "Property" },
            { letter: "D", text: "Recover" },
            { letter: "E", text: "Recycle" },
            { letter: "F", text: "Reduce" },
            { letter: "G", text: "Repair" },
            { letter: "H", text: "Reuse" },
            { letter: "I", text: "Waste segregation" },
          ],
          unused: "G and I",
        },
      ],
    },
    {
      title: "PART IV. CONSTRUCTED RESPONSE (15 points)",
      directions:
        "Answer each question in complete sentences in the space provided. Use what you learned about materials, changes in materials and the 5Rs. Each item is worth 3 points and is scored with a scoring guide: full points go to answers that are correct, complete and explained.",
      items: [
        {
          kind: "open", n: 36, points: 3,
          stem: "At home or in school, materials can be useful or harmful depending on how they are used. Classify each material and use below as useful or harmful. Name the property that makes it useful or harmful.",
          subparts: ["a. A pencil used to write on paper", "b. A broken glass bottle left on the classroom floor", "c. A rubber band used to hold papers together"],
          guideTitle: "Item 36 – Objective 1, LOTS",
          guide: [
            { score: "3 pts", criteria: "Correctly classifies all three and identifies the property for each." },
            { score: "2 pts", criteria: "Correctly classifies and explains two materials." },
            { score: "1 pt", criteria: "Correctly classifies and explains one material." },
            { score: "0 pts", criteria: "No correct classification with property, or no answer." },
          ],
        },
        {
          kind: "open", n: 37, points: 3,
          stem: "A family is making a handle for a cooking pot. The handle should not easily become hot when the pot is used. The family can choose from these materials: wood, iron, tissue paper. Which material is most suitable? Name the property that makes it suitable. Explain why one of the other materials is not suitable.",
          guideTitle: "Item 37 – Objective 2, LOTS (1 point per part)",
          guide: [
            { score: "1 pt", criteria: "Chooses wood as the most suitable material." },
            { score: "1 pt", criteria: "Identifies the relevant property of wood." },
            { score: "1 pt", criteria: "Explains why one other material is unsuitable." },
            { score: "0 pts", criteria: "No correct response for that part." },
          ],
        },
        {
          kind: "stimulus",
          title: "For Item 38: Why do pear slices change color?",
          intro: "Three pear slices are placed in different conditions.",
          table: {
            headers: ["Set-up", "Condition", "Result"],
            rows: [
              ["A", "A pear slice is left exposed to air at room temperature.", "The pear slice turns brown."],
              ["B", "A pear slice is placed in an airtight container at room temperature.", "The pear slice stays lighter for a longer time."],
              ["C", "A pear slice is left exposed to air in a warm place.", "The pear slice turns brown more quickly."],
            ],
          },
          fixed: "The Result cells of Set-ups B and C were swapped so the data match the answer key and the science (approved correction M1).",
        },
        {
          kind: "open", n: 38, points: 3,
          stem: "Answer the following:",
          subparts: ["a. What condition causes the exposed pear slice to turn brown?", "b. What evidence from the set-ups supports your answer?", "c. Which two set-ups differ only in the supply of air?"],
          guideTitle: "Item 38 – Objective 9, HOTS – Analyzing (1 point per part)",
          guide: [
            { score: "1 pt", criteria: "Identifies air or oxygen as the condition." },
            { score: "1 pt", criteria: "Cites the contrasting results as evidence." },
            { score: "1 pt", criteria: "Selects Set-ups A and B." },
            { score: "0 pts", criteria: "No correct response for that part." },
          ],
        },
        {
          kind: "open", n: 39, points: 3,
          stem: "A classmate wants to throw away an old container because it is no longer being used for its original purpose. What could you suggest doing with the container instead? Which of the 5Rs does your suggestion demonstrate? Explain how your suggestion can help reduce waste.",
          guideTitle: "Item 39 – Objective 5, LOTS",
          guide: [
            { score: "3 pts", criteria: "Names the correct 5R, describes a suitable action, and explains how it reduces waste." },
            { score: "2 pts", criteria: "Names the correct 5R and describes a suitable action, but gives an incomplete explanation." },
            { score: "1 pt", criteria: "Names a suitable 5R or gives an appropriate action, but provides little or no explanation." },
            { score: "0 pts", criteria: "Incorrect, irrelevant, or no answer." },
          ],
        },
        {
          kind: "open", n: 40, points: 3,
          stem: "Your classroom produces a large amount of paper waste every day. What two actions can you recommend to reduce this waste? Explain why each action would help.",
          guideTitle: "Item 40 – Objective 5, LOTS",
          guide: [
            { score: "3 pts", criteria: "Gives two appropriate actions and explains how each helps reduce paper waste." },
            { score: "2 pts", criteria: "Gives two appropriate actions but explains only one clearly, or gives one appropriate action with a complete explanation." },
            { score: "1 pt", criteria: "Gives one appropriate action with little or no explanation." },
            { score: "0 pts", criteria: "Incorrect, irrelevant, or no answer." },
          ],
        },
      ],
    },
  ],
};
