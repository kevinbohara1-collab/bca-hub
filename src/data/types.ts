export type Theme = "violet" | "blue" | "green" | "peach";
export type Art =
  | "computer"
  | "code"
  | "database"
  | "web"
  | "tree"
  | "math"
  | "network"
  | "layers"
  | "chart"
  | "plan"
  | "cloud";
export type Quiz = [
  question: string,
  choices: [string, string, string],
  answer: number,
  explanation: string,
];
export interface Topic {
  unit?: {
    number: number;
    hours: string;
    sections: { heading: string; body: string }[];
    exercise: string;
    solution: string;
    lab?: { filename: string; source: string };
  };
  id: string;
  title: string;
  intro: string;
  idea: string;
  example: string;
  quiz: Quiz;
  code?: { language: string; text: string };
}
export interface Subject {
  course?: {
    hours: string;
    assessment: string;
    reading: string;
    language?: string;
  };
  id: string;
  title: string;
  officialTitle: string;
  code: string;
  semester: number;
  theme: Theme;
  art: Art;
  description: string;
  overview: string;
  topics: Topic[];
}
export function topic(
  id: string,
  title: string,
  intro: string,
  idea: string,
  example: string,
  quiz: Quiz,
  code?: Topic["code"],
): Topic {
  return { id, title, intro, idea, example, quiz, code };
}
