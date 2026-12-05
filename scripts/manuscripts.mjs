import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../", import.meta.url));
export const proseWords = (text) =>
  (
    text
      .replace(/```[^\n]*\n[\s\S]*?```/g, " ")
      .match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}'’-]*/gu) || []
  ).length;
export async function readCourses() {
  const courses = [];
  const baseline = JSON.parse(
    await readFile(join(root, "scripts/header-baseline.json"), "utf8"),
  );
  for (let semester = 1; semester <= 3; semester++) {
    const directory = join(root, "src/data/units", `semester-${semester}`);
    for (const name of (await readdir(directory))
      .filter((f) => f.endsWith(".md"))
      .sort()) {
      const code = name.slice(0, -3),
        path = join(directory, name),
        source = (await readFile(path, "utf8")).replace(/\r\n?/g, "\n");
      const chunks = source
        .trim()
        .split(/(?=^## \d+ \| )/m)
        .filter(Boolean);
      const units = chunks.map((chapter, i) => {
        const [header, ...lines] = chapter.trim().split("\n");
        const match = /^## (\d+) \| (.+) \| (.+)$/.exec(header);
        if (!match || Number(match[1]) !== i + 1)
          throw new Error(`${code}: invalid unit header at ${i + 1}`);
        const [intro, ...rest] = lines.join("\n").split(/^### /m);
        const parts = rest.map((part) => {
          const [heading, ...body] = part.trim().split("\n");
          return { heading, body: body.join("\n").trim() };
        });
        if (
          !intro.trim() ||
          parts.length < 5 ||
          parts.some((s) => !s.heading || !s.body)
        )
          throw new Error(`${code} ${i + 1}: incomplete content`);
        const end = parts.slice(-4);
        if (
          end.map((s) => s.heading).join("/") !==
          "Example/Practice/Solution/Check"
        )
          throw new Error(`${code} ${i + 1}: final four sections invalid`);
        const check = end[3].body.split("\n");
        if (
          check.length !== 5 ||
          check.slice(1, 4).filter((s) => s.startsWith("*")).length !== 1 ||
          check.some((x) => !x.trim())
        )
          throw new Error(`${code} ${i + 1}: invalid five-line Check`);
        const sections = parts.slice(0, -4),
          words = proseWords([intro, ...parts.map((s) => s.body)].join("\n"));
        const problems = sections
          .map((s) => ({ heading: s.heading, words: proseWords(s.body) }))
          .filter((s) => s.words < 300 || s.words > 600);
        return {
          number: i + 1,
          title: match[2],
          hours: match[3],
          header,
          intro: intro.trim(),
          sections,
          example: end[0].body,
          practice: end[1].body,
          solution: end[2].body,
          check,
          words,
          sectionLengthIssues: problems,
          sourceDigest: createHash("sha256")
            .update(chapter.trim())
            .digest("hex"),
        };
      });
      const digest = createHash("sha256")
        .update(units.map((u) => u.header).join("\n"))
        .digest("hex");
      if (digest !== baseline[code])
        throw new Error(
          `${code}: the original unit headers or order have changed.`,
        );
      courses.push({ code, semester, path, units });
    }
  }
  if (courses.length !== Object.keys(baseline).length)
    throw new Error("A required course manuscript is missing.");
  return courses;
}
