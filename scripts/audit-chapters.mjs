import { mkdir, writeFile, readFile } from "node:fs/promises";
import { join } from "node:path";
import { readCourses, root } from "./manuscripts.mjs";

const MIN = 2000, MAX = 3600, SECTION_MIN = 300, SECTION_MAX = 600;
const courseArg = process.argv.indexOf("--course");
const onlyCourse = courseArg >= 0 ? process.argv[courseArg + 1] : null;
if (courseArg >= 0 && !onlyCourse) throw new Error("Use --course followed by a course code.");
const allCourses = await readCourses();
const supplied = await readFile(join(root, "BCA_Syllabus_Sem1-3.txt"), "utf8").catch(() => null);
const sourceAvailable = !!supplied;
const courses = onlyCourse ? allCourses.filter(c => c.code === onlyCourse) : allCourses;
if (onlyCourse && !courses.length) throw new Error(`Unknown course: ${onlyCourse}`);

const failures = [];
if (!sourceAvailable) failures.push("BCA_Syllabus_Sem1-3.txt is missing; syllabus coverage cannot be verified, so no course may be marked done.");
const table = [];
const report = {
  sourceFile: "BCA_Syllabus_Sem1-3.txt",
  sourceAvailable,
  coverageVerified: false,
  thresholds: { unitProseWordsMin: MIN, unitProseWordsMax: MAX, topicProseWordsMin: SECTION_MIN, topicProseWordsMax: SECTION_MAX },
  note: "A length audit cannot prove syllabus coverage. Each unit must be editorially checked against the authoritative syllabus.",
  counts: { courses: courses.length, units: 0, unitsWithinLengthTarget: 0, unitsOutsideLengthTarget: 0, sectionsOutsideLengthTarget: 0 },
  courses: [],
};
for (const course of courses) {
  const rows = course.units.map(unit => {
    const inUnitRange = unit.words >= MIN && unit.words <= MAX;
    const sectionFailures = unit.sectionLengthIssues;
    report.counts.units++;
    if (inUnitRange) report.counts.unitsWithinLengthTarget++; else report.counts.unitsOutsideLengthTarget++;
    report.counts.sectionsOutsideLengthTarget += sectionFailures.length;
    if (!inUnitRange) failures.push(`${course.code} Unit ${unit.number} (${unit.title}): ${unit.words} prose words; expected ${MIN}-${MAX}.`);
    for (const section of sectionFailures) failures.push(`${course.code} Unit ${unit.number} topic "${section.heading}": ${section.words} prose words; expected ${SECTION_MIN}-${SECTION_MAX}.`);
    const row = { unit: unit.number, title: unit.title, proseWords: unit.words, withinRange: inUnitRange, topics: unit.sections.length, sectionIssues: sectionFailures.length };
    table.push({ course: course.code, semester: course.semester, ...row });
    return row;
  });
  report.courses.push({ course: course.code, semester: course.semester, units: rows });
  console.log(`${course.code}: ${rows.filter(r => r.withinRange).length}/${rows.length} units pass the ${MIN}-${MAX}-word rule.`);
}
await mkdir(join(root, "reports"), { recursive: true });
await writeFile(join(root, "reports/chapter-audit.json"), JSON.stringify(report, null, 2) + "\n");
const lines = ["| Course | Sem | Unit | Topic | Words | Topics | Result |", "| --- | ---: | ---: | --- | ---: | ---: | --- |", ...table.map(r => `| ${r.course} | ${r.semester} | ${r.unit} | ${r.title.replace(/\|/g, "\\|")} | ${r.proseWords} | ${r.topics} | ${r.withinRange && !r.sectionIssues ? "PASS" : "FAIL"} |`)];
await writeFile(join(root, "reports/audit-table.md"), lines.join("\n") + "\n");
const progress = {
  updated: new Date().toISOString(),
  rule: `${MIN}-${MAX} prose words per unit, excluding fenced code blocks.`,
  sourceAvailable,
  courses: allCourses.map(c => {
    const checked = report.courses.find(x => x.course === c.code);
    const units = checked?.units || c.units.map(u => ({ unit: u.number, title: u.title, proseWords: u.words, withinRange: u.words >= MIN && u.words <= MAX, sectionIssues: u.sectionLengthIssues.length }));
    const done = sourceAvailable && units.every(u => u.withinRange && !u.sectionIssues);
    return { course: c.code, semester: c.semester, status: done ? "done" : "not started", units };
  }),
};
await writeFile(join(root, "reports/progress.json"), JSON.stringify(progress, null, 2) + "\n");
const md = ["# Chapter rewrite progress", "", `Rule: **${MIN}–${MAX} prose words per unit**; fenced code is excluded. Topic sections must be ${SECTION_MIN}–${SECTION_MAX} words.`, "", sourceAvailable ? "> The syllabus source file is available for a future editorial review. Structural length checks alone do not certify topic coverage." : "> The authoritative `BCA_Syllabus_Sem1-3.txt` was not available in this run, so no course is marked done. Do not substitute the earlier transcription without the owner's authorization.", "", "| Course | Status | Units passing / total | Word counts |", "| --- | --- | ---: | --- |", ...progress.courses.map(c => {
  const pass = c.units.filter(u => u.withinRange && !u.sectionIssues).length;
  return `| ${c.course} | ${c.status} | ${pass}/${c.units.length} | ${c.units.map(u => `U${u.unit}: ${u.proseWords}`).join(", ")} |`;
}), "", "## Resume order", "", "BCAC234, BCAC235, BCAM233, BCAS232, BCAE231, BCAC123, BCAC124, BCAC125, BCAM122, BCAE121, BCAC113, BCAC114, BCAC115, BCAM112, BCAN111.", ""];
await writeFile(join(root, "reports/progress.md"), md.join("\n"));
console.log(`Audit table: reports/audit-table.md (${table.length} units). Progress: reports/progress.md.`);
console.log("Source:", "BCA_Syllabus_Sem1-3.txt is missing; coverage cannot be verified.");
if (failures.length) {
  console.error(`AUDIT FAILED for ${failures.length} issue(s):`);
  for (const failure of failures.slice(0, 40)) console.error(`- ${failure}`);
  if (failures.length > 40) console.error(`- ...and ${failures.length - 40} more.`);
  process.exitCode = 1;
} else {
  console.log("AUDIT PASSED: every checked unit meets the length and topic-section rules.");
}
