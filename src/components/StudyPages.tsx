import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock3,
  Lightbulb,
  ListTree,
  RotateCcw,
} from "lucide-react";
import {
  lessonUrl,
  semesterUrl,
  unitsFor,
  type UnitTopic,
  type Subject,
  type Topic,
} from "../data/subjects";
import { CourseArt } from "./Artwork";
import { useLearning } from "./LearningState";
import { NoteText, Practice, UnitSections } from "./UnitNotes";

export function Breadcrumbs({
  items,
  root = { title: "Home", url: "#/" },
}: {
  items: { title: string; url?: string }[];
  root?: { title: string; url: string };
}) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <a href={root.url}>{root.title}</a>
      {items.map((item, i) => (
        <span key={i}>
          <ChevronRight size={13} />
          {item.url ? (
            <a href={item.url}>{item.title}</a>
          ) : (
            <span aria-current="page">{item.title}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

function KnowledgeCheck({ topic }: { topic: Topic }) {
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [question, choices, answer, explanation] = topic.quiz;
  const correct = choice === answer;
  return (
    <form
      className="knowledge-check"
      onSubmit={(e) => {
        e.preventDefault();
        if (choice !== null) setChecked(true);
      }}
    >
      <p className="eyebrow">
        <Lightbulb size={15} />
        Quick check
      </p>
      <fieldset lang={/[\u0900-\u097f]/.test(question) ? "ne" : "en"}>
        <legend>{question}</legend>
        <div className="quiz-choices">
          {choices.map((text, i) => (
            <label
              key={text}
              className={`quiz-choice ${choice === i ? "chosen" : ""} ${checked && i === answer ? "answer-correct" : ""} ${checked && i === choice && !correct ? "answer-wrong" : ""}`}
            >
              <input
                type="radio"
                name={`quiz-${topic.id}`}
                value={i}
                checked={choice === i}
                disabled={checked}
                onChange={() => setChoice(i)}
              />
              <span className="choice-letter">
                {String.fromCharCode(65 + i)}
              </span>
              <span>{text}</span>
              {checked && i === answer && <Check size={17} />}
            </label>
          ))}
        </div>
      </fieldset>
      {!checked ? (
        <button
          type="submit"
          className="button quiz-submit"
          disabled={choice === null}
        >
          Check answer
          <ArrowRight size={15} />
        </button>
      ) : (
        <div
          className={`quiz-feedback ${correct ? "correct" : "incorrect"}`}
          role="status"
        >
          <strong>
            {correct ? "That's right!" : "Not quite. Let's look at why."}
          </strong>
          <p lang={/[\u0900-\u097f]/.test(explanation) ? "ne" : "en"}>
            {explanation}
          </p>
          {!correct && (
            <button
              type="button"
              className="text-link"
              onClick={() => {
                setChoice(null);
                setChecked(false);
              }}
            >
              <RotateCcw size={14} />
              Try again
            </button>
          )}
        </div>
      )}
    </form>
  );
}

export function SemesterReader({
  subject,
  requestedUnit,
}: {
  subject: Subject;
  requestedUnit?: UnitTopic;
}) {
  const { completed, savedTopics, savedSubjects, toggle, visit } =
    useLearning();
  const units = unitsFor(subject);
  // Resolve a subject-only URL once per entry. Completing the current unit
  // must not silently switch the reader, quiz, or bookmark to another unit.
  const [topic] = useState(
    () =>
      requestedUnit ??
      units.find((t) => !completed.includes(`${subject.id}/${t.id}`)) ??
      units[0],
  );
  const nepali = subject.code === "BCAN111";
  const subjectSaved = savedSubjects.includes(subject.id);
  const [outline, setOutline] = useState(false);
  const key = `${subject.id}/${topic.id}`;
  useEffect(() => visit(key), [key, visit]);
  const index = units.findIndex((t) => t.id === topic.id);
  const isSaved = savedTopics.includes(key),
    isDone = completed.includes(key);
  const done = units.filter((t) =>
    completed.includes(`${subject.id}/${t.id}`),
  ).length;
  const previous = units[index - 1],
    next = units[index + 1];
  const minutes = Math.max(
    2,
    Math.ceil(
      `${topic.intro} ${topic.unit.sections.map((s) => s.body).join(" ")} ${topic.example} ${topic.unit.exercise}`.split(
        /\s+/,
      ).length / 180,
    ) + 1,
  );
  return (
    <div className={`reader-layout semester-reader theme-${subject.theme}`}>
      <aside className={`reader-sidebar ${outline ? "is-open" : ""}`}>
        <button
          className="outline-toggle"
          aria-expanded={outline}
          aria-controls={`outline-${subject.id}`}
          onClick={() => setOutline(!outline)}
        >
          <ListTree size={17} />
          Subject outline
          <ChevronDown size={15} />
        </button>
        <div className="outline-content" id={`outline-${subject.id}`}>
          <div className="sidebar-course">
            <CourseArt art={subject.art} />
            <span>{subject.officialTitle}</span>
          </div>
          <p className="sidebar-meta">
            Semester {subject.semester} <span>/</span> {subject.code}
          </p>
          <div className="semester-subject-actions">
            <a href="#/notes">
              <BookOpen size={14} />
              Student Notes
            </a>
            <button
              type="button"
              aria-pressed={subjectSaved}
              onClick={() => toggle("savedSubjects", subject.id)}
            >
              <Bookmark
                size={14}
                fill={subjectSaved ? "currentColor" : "none"}
              />
              {subjectSaved ? "Subject saved" : "Save subject"}
            </button>
          </div>
          <div className="progress-label">
            <span>Your progress</span>
            <strong>
              {done}/{units.length}
            </strong>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Subject progress"
            aria-valuemin={0}
            aria-valuemax={units.length}
            aria-valuenow={done}
          >
            <span style={{ width: `${(done / units.length) * 100}%` }} />
          </div>
          <p className="outline-title">Syllabus units</p>
          <nav aria-label="Subject units">
            {units.map((t, i) => (
              <a
                className={`outline-item ${t.id === topic.id ? "current" : ""}`}
                key={t.id}
                href={lessonUrl(subject.id, t.id)}
                aria-current={t.id === topic.id ? "page" : undefined}
                aria-label={`Unit ${t.unit.number}: ${t.title}${completed.includes(`${subject.id}/${t.id}`) ? ", completed" : ""}`}
              >
                {completed.includes(`${subject.id}/${t.id}`) ? (
                  <CheckCircle2 size={15} className="complete-ink" />
                ) : (
                  <span className="outline-index">{i + 1}</span>
                )}
                <span lang={subject.course?.language}>
                  {`Unit ${t.unit.number}: `}
                  {t.title}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </aside>
      <article className="lesson-article" aria-labelledby="unit-title">
        <div className="lesson-topline">
          <p className="eyebrow">
            Unit {topic.unit.number}{" "}
            <span className="eyebrow-muted">/ {topic.unit.hours}</span>
          </p>
          <span className="read-time">
            <Clock3 size={14} />
            {minutes} min read
          </span>
        </div>
        <h1 id="unit-title" lang={nepali ? "ne" : "en"}>
          {topic.title}
        </h1>
        {subject.course && (
          <p className="lesson-provenance">
            Study notes, not the official syllabus.
          </p>
        )}
        <p className="lesson-intro" lang={subject.course?.language}>
          {topic.intro}
        </p>
        <button
          className={`save-note ${isSaved ? "is-saved" : ""}`}
          aria-pressed={isSaved}
          onClick={() => toggle("savedTopics", key)}
        >
          <Bookmark size={15} fill={isSaved ? "currentColor" : "none"} />
          {isSaved ? "Topic saved" : "Save topic"}
        </button>
        <UnitSections unit={topic.unit} nepali={nepali} />
        <section className="worked-example" lang={subject.course?.language}>
          <p className="eyebrow">
            <BookOpen size={15} />
            {nepali ? "उदाहरण" : "Worked example"}
          </p>
          <NoteText text={topic.example} />
        </section>
        <Practice unit={topic.unit} nepali={nepali} />
        <KnowledgeCheck topic={topic} />
        <div className="completion-row">
          <div>
            <strong>
              {isDone
                ? "Learning, one topic at a time."
                : "Finished this topic?"}
            </strong>
            <span>
              {isDone
                ? "This topic is in your completed collection."
                : "Mark it complete to keep track of your progress."}
            </span>
          </div>
          <button
            className={`button ${isDone ? "completed-button" : "primary"}`}
            aria-pressed={isDone}
            onClick={() => toggle("completed", key)}
          >
            {isDone ? <CheckCircle2 size={16} /> : <Circle size={16} />}{" "}
            {isDone ? "Completed" : "Mark complete"}
          </button>
        </div>
        <nav className="lesson-pagination" aria-label="Unit navigation">
          {previous ? (
            <a href={lessonUrl(subject.id, previous.id)}>
              <span>
                <ArrowLeft size={13} />
                Previous unit
              </span>
              <strong>{previous.title}</strong>
            </a>
          ) : (
            <a href={semesterUrl(subject.semester)}>
              <span>
                <ArrowLeft size={13} />
                Back to
              </span>
              <strong>Semester {subject.semester} subjects</strong>
            </a>
          )}
          {next ? (
            <a href={lessonUrl(subject.id, next.id)}>
              <span>
                Next unit
                <ArrowRight size={13} />
              </span>
              <strong>{next.title}</strong>
            </a>
          ) : (
            <a href={semesterUrl(subject.semester)}>
              <span>
                Finish
                <ArrowRight size={13} />
              </span>
              <strong>Semester {subject.semester} subjects</strong>
            </a>
          )}
        </nav>
      </article>
    </div>
  );
}
