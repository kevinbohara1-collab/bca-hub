import { dataAndWeb } from "./data-and-web";
import { advanced } from "./advanced";
import { addUnitLibrary } from "./unitLibrary";
import { curriculum } from "./curriculum";
import type { Subject, Topic } from "./types";
export type { Subject, Topic } from "./types";
export const subjects = addUnitLibrary(
  [...dataAndWeb, ...advanced],
  curriculum,
);
export const allTopics = subjects.flatMap((subject) =>
  subject.topics.map((topic) => ({
    subject,
    topic,
    key: `${subject.id}/${topic.id}`,
    keywords:
      `${subject.title} ${subject.officialTitle} ${subject.code} semester ${subject.semester} ${topic.unit ? `unit ${topic.unit.number}` : ""} ${topic.title} ${topic.intro} ${topic.idea} ${topic.example} ${topic.unit?.sections.map((s) => `${s.heading} ${s.body}`).join(" ") || ""}`.toLowerCase(),
  })),
);
export type UnitTopic = Topic & { unit: NonNullable<Topic["unit"]> };
export const unitsFor = (subject: Subject): UnitTopic[] =>
  subject.topics.filter(
    (topic): topic is UnitTopic => topic.unit !== undefined,
  );

// The older supplementary readings are not syllabus units. Keep their IDs for
// existing learning collections, without offering them as semester chapters.
export const unitSubjects = subjects.filter(
  (subject) => unitsFor(subject).length > 0,
);
const subjectById = new Map(subjects.map((subject) => [subject.id, subject]));

export const semesterUrl = (semester?: number) =>
  semester === undefined ? "#/semesters" : `#/semesters/${semester}`;
export function subjectUrl(id: string): string {
  const subject = subjectById.get(id);
  return subject
    ? `${semesterUrl(subject.semester)}/${subject.id}`
    : semesterUrl();
}
export function lessonUrl(id: string, unitId: string): string {
  return subjectById.has(id)
    ? `${subjectUrl(id)}/${encodeURIComponent(unitId)}`
    : semesterUrl();
}
