import type { Art, Quiz, Subject, Theme, Topic } from "./types";

const documents = import.meta.glob<string>("./units/*/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});
const labs = import.meta.glob<string>("./labs/*.py", {
  eager: true,
  query: "?raw",
  import: "default",
});

function readUnits(source: string, code: string): Topic[] {
  return source
    .replace(/\r\n?/g, "\n")
    .trim()
    .split(/^## /m)
    .filter(Boolean)
    .map((chapter, index) => {
      const [header, ...lines] = chapter.split("\n");
      const [number, title, hours] = header.split(" | ");
      const [intro, ...blocks] = lines.join("\n").trim().split(/^### /m);
      const sections = blocks.map((block) => {
        const [heading, ...body] = block.trim().split("\n");
        return { heading, body: body.join("\n").trim() };
      });
      const field = (name: string) =>
        sections.find((s) => s.heading === name)?.body || "";
      const notes = sections.filter(
        (s) =>
          !["Example", "Practice", "Solution", "Check"].includes(s.heading),
      );
      const [q, a, b, c, explanation] = field("Check").split("\n");
      const options = [a, b, c];
      if (
        Number(number) !== index + 1 ||
        !title ||
        !hours ||
        !intro.trim() ||
        notes.length < 2 ||
        !field("Example") ||
        !field("Practice") ||
        !field("Solution") ||
        !explanation ||
        options.filter((x) => x?.startsWith("*")).length !== 1
      )
        throw new Error(`Incomplete unit ${number} in ${code}`);
      const quiz: Quiz = [
        q,
        options.map((s) => s.replace(/^\*/, "")) as Quiz[1],
        options.findIndex((s) => s.startsWith("*")),
        explanation,
      ];
      const filename = `${code}-unit-${number}.py`;
      const lab = labs[`./labs/${filename}`];
      return {
        id: `unit-${number}`,
        title,
        intro: intro.trim(),
        idea: notes[0].body,
        example: field("Example"),
        quiz,
        unit: {
          number: Number(number),
          hours,
          sections: notes,
          exercise: field("Practice"),
          solution: field("Solution"),
          lab: lab ? { filename, source: lab } : undefined,
        },
      };
    });
}

const practical =
  "Internal assessment: 40. Practical/viva: 20 (internal 5; external lab report 5, lab exam 5, viva 5). Semester theory examination: 40. Pass each component separately.";
const fourTens =
  " Internal: attendance, internal exam, readiness, and lab/project/presentation carry 10 marks each.";
const third =
  practical +
  fourTens +
  " Theory paper: six short answers at 5 marks and one long answer at 10 marks.";
const courses: [
  string,
  string,
  string,
  string,
  Theme,
  Art,
  string,
  string,
  string,
][] = [
  [
    "BCAN111",
    "nepali-writing",
    "Nepali Writing",
    "मानक वर्णविन्यासदेखि प्रतिवेदन र सूचना रूपान्तरणसम्मका अभ्यास।",
    "peach",
    "plan",
    "48 hours, theory",
    "The supplied transcription does not specify a marks breakdown for BCAN111.",
    "प्रयोगात्मक नेपाली व्याकरण, हेमाङ्ग राज अधिकारी; नेपाली बोध र रचनाकौशल, लालानाथ सुवेदी।",
  ],
  [
    "BCAM112",
    "basic-mathematics",
    "Basic Mathematics I",
    "Connect logic, matrices, counting, graphs, vectors, and optimization.",
    "peach",
    "math",
    "48 hours, theory",
    "Internal 40: five project questions with presentation/viva (25), lab work (5), midterm (10). Final exam 60: short and long answers/cases; question counts are not specified.",
    "Rosen: Discrete Mathematics and Its Applications; Lay et al.: Linear Algebra and Its Applications.",
  ],
  [
    "BCAC113",
    "computer-fundamentals",
    "Introduction to IT",
    "Explore computers, office tools, media, AI, and responsible digital practice.",
    "violet",
    "computer",
    "64 hours: 32 theory + 32 practical",
    practical + fourTens,
    "Sinha & Sinha: Computer Fundamentals; Bowen & Watson: Teaching with AI.",
  ],
  [
    "BCAC114",
    "python-programming",
    "Python Programming",
    "Build Python programs from first scripts to data analysis.",
    "blue",
    "code",
    "64 hours: 32 theory + 32 practical",
    practical +
      " Internal work includes attendance, an exam, readiness, and lab/project/presentation.",
    "Matthes: Python Crash Course; Beazley & Jones: Python Cookbook.",
  ],
  [
    "BCAC115",
    "hardware-troubleshooting",
    "Hardware & Troubleshooting",
    "Diagnose PC, mobile, and operating-system problems methodically.",
    "green",
    "computer",
    "64 hours: 32 theory + 32 practical",
    practical,
    "Gookin: Troubleshooting & Maintaining PCs All-in-One; Mueller: Upgrading and Repairing PCs.",
  ],
  [
    "BCAC123",
    "java-programming",
    "OOP with Java",
    "Design Java classes, interfaces, inheritance, and reliable file operations.",
    "violet",
    "code",
    "64 hours: 32 theory + 32 practical",
    practical +
      " Internal: attendance 5, exam 15, assignments 10, lab/project/presentation 10. Unit hours are reproduced as supplied and total 52, rather than the stated course total of 64.",
    "Somashekara et al.: Object Oriented Programming with JAVA; Sierra & Bates: Head First Java.",
  ],
  [
    "BCAC124",
    "discrete-structure",
    "Discrete Structure",
    "Reason about logic, sets, relations, counting, and graphs.",
    "green",
    "tree",
    "48 hours: 32 theory + 16 practical",
    practical +
      " Internal: attendance 5, group work/presentation 10, assignments 10, unit test/midterm 15.",
    "Levin: Discrete Mathematics: An Open Introduction; Erciyes: Discrete Mathematics and Graph Theory.",
  ],
  [
    "BCAE121",
    "english-grammar",
    "English I",
    "Develop clear English grammar, reading, writing, and speaking.",
    "peach",
    "plan",
    "48 hours, theory",
    "Internal 40: attendance 5, assignments 10, presentation 10, midterm 15. Final examination 60.",
    "English File Upper-Intermediate, Fourth Edition, A and B; Practical English Usage.",
  ],
  [
    "BCAM122",
    "mathematics-ii",
    "Basic Mathematics II",
    "Apply calculus, numerical approximation, and series to computing.",
    "blue",
    "math",
    "48 hours, theory",
    "Internal 40: five problem presentations/vivas (15), lab (5), midterm (15), attendance (5). Final examination 60; question counts are not given.",
    "Stewart: Calculus: Early Transcendentals; Chapra & Canale: Numerical Methods for Engineers.",
  ],
  [
    "BCAC125",
    "computer-architecture",
    "Computer Architecture",
    "Trace instructions through the processor, memory, and I/O system.",
    "violet",
    "layers",
    "64 hours: 32 theory + 32 practical",
    practical +
      " Internal: attendance 5, exam 15, assignments 10, lab/project/presentation 10.",
    "Mano: Computer System Architecture; Tanenbaum: Structured Computer Organization.",
  ],
  [
    "BCAE231",
    "communication-skills",
    "English II",
    "Communicate technical ideas across teams, media, and cultures.",
    "peach",
    "plan",
    "48 hours, compulsory",
    "Suggested internal 40: listening/speaking 5, presentation 5, group discussion/role play 5, professional writing 5, technical communication 5, midterm 10, participation 5. Suggested final 60: short answers 36, long answers 24.",
    "Sampson et al.: Fundamentals of Communication; Bailey: Academic Writing.",
  ],
  [
    "BCAS232",
    "probability-statistics",
    "Probability & Statistics",
    "Describe data, model uncertainty, and interpret statistical evidence.",
    "green",
    "chart",
    "64 hours: 32 theory + 32 practical",
    third,
    "Miller and Freund's Probability and Statistics for Engineers; Hogg et al.: Probability and Statistical Inference.",
  ],
  [
    "BCAM233",
    "numerical-methods",
    "Numerical Methods",
    "Approximate roots, solve systems, and analyze numerical error.",
    "blue",
    "math",
    "64 hours: 32 theory + 32 practical",
    third,
    "Kong, Siauw & Bayen: Python Programming and Numerical Methods; Chapra & Clough: Applied Numerical Methods with Python.",
  ],
  [
    "BCAC234",
    "database-management",
    "Database Management",
    "Model data, write SQL, and reason about transactions and distributed systems.",
    "green",
    "database",
    "64 hours: 32 theory + 32 practical",
    third,
    "Elmasri & Navathe: Fundamentals of Database Systems; Silberschatz et al.: Database System Concepts.",
  ],
  [
    "BCAC235",
    "data-structures",
    "Data Structures & Algorithms",
    "Build and trace lists, stacks, trees, graphs, searches, and sorts.",
    "blue",
    "tree",
    "64 hours: 32 theory + 32 practical",
    third,
    "Wengrow: A Common-Sense Guide to Data Structures and Algorithms; Lafore: Data Structures & Algorithms in Java.",
  ],
];

export function addUnitLibrary(
  original: Subject[],
  curriculum: [string, string][][],
): Subject[] {
  const expanded = courses.map(
    ([
      code,
      id,
      title,
      description,
      theme,
      art,
      hours,
      assessment,
      reading,
    ]) => {
      const semester =
        curriculum.findIndex((row) => row.some((c) => c[0] === code)) + 1;
      const source = documents[`./units/semester-${semester}/${code}.md`];
      if (!source) throw new Error(`Missing notes for ${code}`);
      const units = readUnits(source, code);
      return {
        id,
        title,
        description,
        theme,
        art,
        semester,
        code,
        officialTitle: curriculum[semester - 1].find((c) => c[0] === code)![1],
        overview:
          description +
          ` Study the ${units.length} syllabus units below, then test your understanding with the exercises and worked solutions.`,
        course: {
          hours,
          assessment,
          reading,
          language: code === "BCAN111" ? "ne" : "en",
        },
        topics: units,
      } satisfies Subject;
    },
  );
  const catalogue = [...expanded, ...original];
  const order = [
    "BCAC113",
    "BCAC114",
    "BCAC234",
    "BCAC245",
    "BCAC235",
    "BCAM112",
    "BCAC123",
    "BCAC243",
    "BCAC354",
    "BCAC364",
    "BCAM472",
    "BCAC482",
  ];
  return [
    ...order.map((code) => catalogue.find((s) => s.code === code)!),
    ...catalogue.filter((s) => !order.includes(s.code)),
  ];
}
