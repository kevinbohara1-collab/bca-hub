export type ProseBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; ordered: boolean; start: number; items: string[] }
  | {
      kind: "table";
      header: string[];
      rows: string[][];
      align: ("left" | "right" | "center")[];
    };

// A literal pipe inside inline code or escaped as \| is part of the cell.
function cells(line: string): string[] {
  const source = line
    .trim()
    .replace(/^\|/, "")
    .replace(/(?<!\\)\|$/, "");
  const result: string[] = [];
  let text = "",
    code = false;
  for (let i = 0; i < source.length; i++) {
    if (source[i] === "\\" && source[i + 1] === "|") {
      text += "|";
      i++;
      continue;
    }
    if (source[i] === "`") code = !code;
    if (source[i] === "|" && !code) {
      result.push(text.trim());
      text = "";
    } else text += source[i];
  }
  result.push(text.trim());
  return result;
}

export function parseProse(text: string): ProseBlock[] {
  const lines = text.replace(/\r\n?/g, "\n").split("\n"),
    blocks: ProseBlock[] = [];
  const bullet = /^\s{0,3}-\s+(.+)/,
    numbered = /^\s{0,3}(\d+)\.\s+(.+)/;
  const isTable = (i: number) => {
    if (!lines[i]?.includes("|") || !lines[i + 1]?.includes("|")) return false;
    const titles = cells(lines[i]),
      rule = cells(lines[i + 1]);
    return (
      titles.length === rule.length &&
      titles.length > 1 &&
      rule.every((cell) => /^:?-{3,}:?$/.test(cell))
    );
  };
  let i = 0;
  while (i < lines.length) {
    if (!lines[i].trim()) {
      i++;
      continue;
    }
    if (isTable(i)) {
      const header = cells(lines[i++]),
        align = cells(lines[i++]).map((s) =>
          s.startsWith(":") && s.endsWith(":")
            ? ("center" as const)
            : s.endsWith(":")
              ? ("right" as const)
              : ("left" as const),
        );
      const rows: string[][] = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        lines[i].includes("|") &&
        !isTable(i)
      ) {
        const row = cells(lines[i++]);
        rows.push(header.map((_, col) => row[col] || ""));
      }
      blocks.push({ kind: "table", header, rows, align });
      continue;
    }
    const first = lines[i].match(numbered),
      ordered = !!first;
    if (first || bullet.test(lines[i])) {
      const matcher = ordered ? numbered : bullet,
        items: string[] = [];
      while (i < lines.length) {
        const match = lines[i].match(matcher);
        if (!match) break;
        let item = match[ordered ? 2 : 1];
        i++;
        while (
          i < lines.length &&
          /^\s{2,}\S/.test(lines[i]) &&
          !bullet.test(lines[i]) &&
          !numbered.test(lines[i]) &&
          !isTable(i)
        )
          item += " " + lines[i++].trim();
        items.push(item);
      }
      blocks.push({
        kind: "list",
        ordered,
        start: first ? Number(first[1]) : 1,
        items,
      });
      continue;
    }
    const words = [lines[i++].trim()];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !bullet.test(lines[i]) &&
      !numbered.test(lines[i]) &&
      !isTable(i)
    )
      words.push(lines[i++].trim());
    blocks.push({ kind: "paragraph", text: words.join(" ") });
  }
  return blocks;
}
