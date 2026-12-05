import type { Topic } from "../data/types";
import { ArrowRight, Download } from "lucide-react";
import { parseProse } from "../utils/noteMarkdown";
import { ExampleOutput } from "./ExampleOutput";

function Inline({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
        .map((s, i) =>
          s.startsWith("`") ? (
            <code key={i}>{s.slice(1, -1)}</code>
          ) : s.startsWith("**") ? (
            <strong key={i}>{s.slice(2, -2)}</strong>
          ) : (
            s
          ),
        )}
    </>
  );
}

export function NoteText({ text }: { text: string }) {
  return (
    <div className="note-prose">
      {text
        .split(/(```[^\n]*\n[\s\S]*?```)/g)
        .filter(Boolean)
        .map((part, i) => {
          if (part.startsWith("```")) {
            const end = part.indexOf("\n");
            const kind = part.slice(3, end).trim();
            const [caption, ...rows] = part
              .slice(end + 1, -3)
              .trim()
              .split("\n");
            if (kind === "flow")
              return (
                <figure className="note-figure" key={i}>
                  <figcaption>{caption}</figcaption>
                  <ol className="note-flow">
                    {rows.map((row, n) => {
                      const [label, detail] = row.split(" | ");
                      return (
                        <li key={n}>
                          <strong>{label}</strong>
                          <span>{detail}</span>
                          {n < rows.length - 1 && (
                            <ArrowRight size={15} aria-hidden="true" />
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </figure>
              );
            if (kind === "table")
              return (
                <div className="note-table-wrap" key={i}>
                  <table className="note-table">
                    <caption>{caption}</caption>
                    <thead>
                      <tr>
                        {rows[0].split(" | ").map((cell, n) => (
                          <th scope="col" key={n}>
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.slice(1).map((row, n) => (
                        <tr key={n}>
                          {row.split(" | ").map((cell, k) => (
                            <td key={k}>
                              <Inline text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            return (
              <div className="code-example" key={i}>
                <div className="code-bar">
                  <span>{part.slice(3, end) || "Example"}</span>
                </div>
                <pre>
                  <code>{part.slice(end + 1, -3).trimEnd()}</code>
                </pre>
                <ExampleOutput
                  language={kind}
                  source={part.slice(end + 1, -3)}
                />
              </div>
            );
          }
          return parseProse(part).map((block, j) => {
            const key = `${i}-${j}`;
            if (block.kind === "paragraph")
              return (
                <p key={key}>
                  <Inline text={block.text} />
                </p>
              );
            if (block.kind === "list") {
              const items = block.items.map((line, k) => (
                <li key={k}>
                  <Inline text={line} />
                </li>
              ));
              return block.ordered ? (
                <ol key={key} className="worked-steps" start={block.start}>
                  {items}
                </ol>
              ) : (
                <ul key={key} className="note-bullets">
                  {items}
                </ul>
              );
            }
            return (
              <div className="note-table-wrap" key={key}>
                <table className="note-table">
                  <thead>
                    <tr>
                      {block.header.map((s, k) => (
                        <th
                          scope="col"
                          key={k}
                          style={{ textAlign: block.align[k] }}
                        >
                          <Inline text={s} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, n) => (
                      <tr key={n}>
                        {row.map((s, k) => (
                          <td key={k} style={{ textAlign: block.align[k] }}>
                            <Inline text={s} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          });
        })}
    </div>
  );
}

export function UnitSections({
  unit,
  nepali,
}: {
  unit: NonNullable<Topic["unit"]>;
  nepali: boolean;
}) {
  return (
    <div lang={nepali ? "ne" : "en"}>
      {unit.number <= 3 && (
        <details className="unit-contents">
          <summary>
            {nepali ? "यस एकाइका विषयहरू" : "Topics in this unit"}
            <span>{unit.sections.length}</span>
          </summary>
          <ol>
            {unit.sections.map((part, i) => (
              <li key={i}>
                <button
                  onClick={() => {
                    const el = document.getElementById(`study-part-${i}`);
                    el?.focus({ preventScroll: true });
                    el?.scrollIntoView({ block: "start" });
                  }}
                >
                  {part.heading}
                </button>
              </li>
            ))}
          </ol>
        </details>
      )}
      {unit.sections.map((s, i) => (
        <section
          className="lesson-section unit-section"
          id={`study-part-${i}`}
          tabIndex={-1}
          key={i}
        >
          <p className="eyebrow">
            {nepali ? "अध्ययन बुँदा" : "Study note"} {unit.number}.{i + 1}
          </p>
          <h2>{s.heading}</h2>
          <NoteText text={s.body} />
        </section>
      ))}
    </div>
  );
}

export function Practice({
  unit,
  nepali,
}: {
  unit: NonNullable<Topic["unit"]>;
  nepali: boolean;
}) {
  return (
    <section
      className="lesson-section practice-section"
      lang={nepali ? "ne" : "en"}
    >
      <h2>{nepali ? "आफैँ अभ्यास गर्नुहोस्" : "Try it yourself"}</h2>
      <NoteText text={unit.exercise} />
      <details className="solution-disclosure">
        <summary>
          {nepali ? "नमुना उत्तर हेर्नुहोस्" : "Show worked solution"}
        </summary>
        <NoteText text={unit.solution} />
      </details>
      {unit.lab && (
        <div className="unit-lab-download">
          <a
            className="button secondary"
            download={unit.lab.filename}
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(unit.lab.source)}`}
          >
            <Download size={15} />
            Download Python lab
          </a>
          <p>
            Open the file in VS Code and run{" "}
            <code>python {unit.lab.filename}</code> with Python 3. No extra
            packages required.
          </p>
        </div>
      )}
    </section>
  );
}
