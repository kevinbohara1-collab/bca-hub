import outputs from "../data/exampleOutputs.json";

interface Execution {
  runtime: string;
  stdin?: string;
  setup?: string;
  test?: string;
  output: string;
}
const runs: Record<string, Execution> = outputs;
export function ExampleOutput({
  language,
  source,
}: {
  language: string;
  source: string;
}) {
  const data = new TextEncoder().encode(
    `${language.toLowerCase()}\n${source.trim()}`,
  );
  let hash = 2166136261;
  for (const byte of data) hash = Math.imul(hash ^ byte, 16777619) >>> 0;
  const run =
    runs[
      `${hash.toString(16).padStart(8, "0")}-${new TextEncoder().encode(source.trim()).length}`
    ];
  if (!run) return null;
  return (
    <details className="code-result" lang="en">
      <summary>
        Show verified output <span>{run.runtime}</span>
      </summary>
      <div>
        {run.setup && <p>{run.setup}</p>}
        {run.stdin && (
          <>
            <p className="output-label">Input supplied</p>
            <pre>{run.stdin}</pre>
          </>
        )}
        {run.test && (
          <>
            <p className="output-label">Test call</p>
            <pre>{run.test}</pre>
          </>
        )}
        <p className="output-label">
          {run.runtime.startsWith("SQLite") ? "Returned rows" : "Actual output"}
        </p>
        <pre>{run.output}</pre>
      </div>
    </details>
  );
}
