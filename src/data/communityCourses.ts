import { curriculum } from "./curriculum";
import { subjects } from "./subjects";
import type { Art, Theme } from "./types";

export interface CommunityCourse {
  code: string;
  title: string;
  semester: number;
  theme: Theme;
  art: Art;
}
const palette: Theme[] = ["violet", "blue", "green", "peach"];
export const communityCourses: CommunityCourse[] = curriculum.flatMap(
  (courses, semester) =>
    courses.map(([code, title], i) => {
      const existing = subjects.find((s) => s.code === code);
      return {
        code,
        title,
        semester: semester + 1,
        theme: existing?.theme || palette[i % 4],
        art: existing?.art || "plan",
      };
    }),
);
