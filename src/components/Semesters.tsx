import { ArrowUpRight, BookOpen, Check, ChevronRight } from "lucide-react";
import { curriculum, facultyUrl } from "../data/curriculum";
import {
  semesterUrl,
  subjectUrl,
  subjects,
  unitsFor,
  type Subject,
  type UnitTopic,
} from "../data/subjects";
import { Breadcrumbs, SemesterReader } from "./StudyPages";
import { CourseArt } from "./Artwork";
import "../styles/semesters.css";

interface SemesterSelection {
  semester: number;
  subject?: Subject;
  unit?: UnitTopic;
}

export function semesterSelection(path: string): SemesterSelection | null {
  const match = /^semesters(?:\/([1-8])(?:\/([^/]+)(?:\/([^/]+))?)?)?$/.exec(
    path,
  );
  if (!match) return null;
  const semester = Number(match[1] ?? 1);
  if (!match[2]) return { semester };
  const courseCodes = curriculum[semester - 1].map(([code]) => code);
  const subject = subjects.find(
    (s) =>
      s.id === match[2] &&
      s.semester === semester &&
      courseCodes.includes(s.code),
  );
  if (!subject) return null;
  const units = unitsFor(subject);
  const unit = units.find((t) => t.id === match[3]);
  if (match[3] && units.length && !unit) return null;
  return { semester, subject, unit };
}

function CourseDetails({ subject }: { subject: Subject }) {
  if (!subject.course) return null;
  return (
    <details className="course-details">
      <summary>Course details, assessment & reading</summary>
      <div>
        <h3>Course structure</h3>
        <p>
          3 credits. {subject.course.hours}. T = theory; P = practical. Unit
          allocations follow the supplied transcription.
        </p>
        <h3>Assessment</h3>
        <p>{subject.course.assessment}</p>
        <h3>Further reading</h3>
        <p>{subject.course.reading}</p>
      </div>
    </details>
  );
}

export function Semesters({ selection }: { selection: SemesterSelection }) {
  const { semester, subject, unit } = selection;
  const hasReader = !!subject && unitsFor(subject).length > 0;
  const courses = curriculum[semester - 1];
  return (
    <div className={`shell semesters-page ${hasReader ? "is-reading" : ""}`}>
      <Breadcrumbs
        root={{ title: "Semesters", url: semesterUrl() }}
        items={[
          {
            title: `Semester ${semester}`,
            url: subject ? semesterUrl(semester) : undefined,
          },
          ...(subject ? [{ title: subject.officialTitle }] : []),
        ]}
      />
      {!hasReader && (
        <div className="page-intro semester-intro">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            BCA curriculum
          </p>
          <h1>Explore semesters</h1>
          <p>Choose your semester and a subject to read its unit notes here.</p>
        </div>
      )}
      <nav className="semester-tabs" aria-label="Choose a semester">
        {curriculum.map((_, i) => (
          <a
            key={i}
            href={semesterUrl(i + 1)}
            aria-current={semester === i + 1 ? "page" : undefined}
          >
            Semester {i + 1}
          </a>
        ))}
      </nav>
      <section
        className="semester-courses"
        aria-labelledby="course-picker-title"
      >
        <div className="course-picker-heading">
          <h2 id="course-picker-title">Semester {semester} subjects</h2>
          <span>{courses.length} courses</span>
        </div>
        <ul className="semester-course-list">
          {courses.map(([code, title]) => {
            const match = subjects.find((s) => s.code === code);
            const available = !!match && unitsFor(match).length > 0;
            const selected = subject?.code === code;
            const label = (
              <>
                <span className="semester-course-art" aria-hidden="true">
                  {match ? (
                    <CourseArt art={match.art} />
                  ) : (
                    <BookOpen size={20} strokeWidth={1.6} />
                  )}
                </span>
                <span className="semester-course-name">
                  <small>{code}</small>
                  <strong>{title}</strong>
                </span>
              </>
            );
            return (
              <li className={`theme-${match?.theme ?? "violet"}`} key={code}>
                {available ? (
                  <a
                    className={`semester-course-choice ${selected ? "selected" : ""}`}
                    href={subjectUrl(match.id)}
                    aria-current={selected ? "true" : undefined}
                  >
                    {label}
                    {selected ? (
                      <Check size={16} aria-hidden="true" />
                    ) : (
                      <ChevronRight size={16} aria-hidden="true" />
                    )}
                  </a>
                ) : (
                  <div className="semester-course-choice syllabus-course">
                    {label}
                    <span className="syllabus-only">Syllabus only</span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
      {hasReader && subject && (
        <>
          <SemesterReader
            key={`${subject.id}/${unit?.id ?? "resume"}`}
            subject={subject}
            requestedUnit={unit}
          />
          <CourseDetails subject={subject} />
        </>
      )}
      {subject && !hasReader && (
        <p className="unavailable-unit">
          {subject.officialTitle} is syllabus only. Unit notes are not available
          for this subject yet.
        </p>
      )}
      <div className="source-note semester-source">
        <BookOpen size={20} />
        <p>
          Curriculum source:{" "}
          <strong>FWU Faculty of Humanities and Social Sciences.</strong>
          <br />
          For revisions and additional syllabuses,{" "}
          <a href={facultyUrl} target="_blank" rel="noreferrer">
            visit the official syllabus directory <ArrowUpRight size={13} />
          </a>
          .
        </p>
      </div>
    </div>
  );
}
