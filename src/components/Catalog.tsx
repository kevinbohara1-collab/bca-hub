import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  GraduationCap,
  SlidersHorizontal,
} from "lucide-react";
import {
  semesterUrl,
  subjectUrl,
  unitSubjects,
  unitsFor,
  type Subject,
} from "../data/subjects";
import { CourseArt } from "./Artwork";
import { useLearning } from "./LearningState";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <GraduationCap size={18} strokeWidth={1.8} />
            Far Western University, Nepal
          </p>
          <h1 id="hero-heading">
            Your BCA
            <br />
            <span>
              Learning{" "}
              <span className="hero-underlined">
                Hub.
                <svg
                  viewBox="0 0 153 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M3 9C45 2 103 0 149 6" />
                </svg>
              </span>
            </span>
          </h1>
          <p className="hero-description">
            Explore subjects, understand key concepts, and build your skills.
            Your BCA journey, one topic at a time.
          </p>
          <div className="hero-buttons">
            <a className="button primary" href="#/semesters">
              Explore semesters <ArrowRight size={17} />
            </a>
            <a className="button secondary" href="#/semesters">
              <BookOpen size={17} />
              View syllabus
            </a>
          </div>
        </div>
        <figure className="hero-visual">
          <img
            src="/images/fwu-gate.webp"
            width={2048}
            height={1152}
            alt="Far Western University central office entrance gate in Mahendranagar, Nepal"
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
}

export function SubjectCard({
  subject,
  index = 0,
}: {
  subject: Subject;
  index?: number;
}) {
  const { completed } = useLearning();
  const units = unitsFor(subject);
  const count = units.filter((t) =>
    completed.includes(`${subject.id}/${t.id}`),
  ).length;
  return (
    <a
      href={subjectUrl(subject.id)}
      className={`subject-card theme-${subject.theme}`}
      style={{ animationDelay: `${Math.min(index, 3) * 55}ms` }}
      aria-label={`${subject.title}, semester ${subject.semester}, ${units.length ? `${units.length} units` : "syllabus only"}`}
    >
      <div className="subject-card-top">
        <CourseArt art={subject.art} />
        <span className="semester-label">Semester {subject.semester}</span>
      </div>
      <div className="subject-card-body">
        <h3>{subject.title}</h3>
        <p>{subject.description}</p>
      </div>
      <div className="subject-card-bottom">
        <span>
          <BookOpen size={15} />
          {count
            ? `${count} of ${units.length} complete`
            : units.length
              ? `${units.length} units`
              : "Syllabus only"}
        </span>
        <span className="card-arrow">
          <ArrowRight size={16} />
        </span>
      </div>
    </a>
  );
}

export function SubjectLibrary() {
  const [semester, setSemester] = useState("all");
  const shown =
    semester === "all"
      ? unitSubjects.slice(0, 4)
      : unitSubjects.filter((s) => s.semester === Number(semester));
  return (
    <section
      className="subject-library shell home-library"
      aria-labelledby="library-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Unit library
          </p>
          <h2 id="library-title">Explore by subject</h2>
          <p className="section-subtitle">
            Choose a subject to read its units in the semester guide.
          </p>
        </div>
        <SemesterSelect value={semester} onChange={setSemester} />
      </div>
      {shown.length ? (
        <div className="subject-grid" key={semester}>
          {shown.map((subject, i) => (
            <SubjectCard subject={subject} key={subject.id} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <BookOpen size={26} />
          <h3>Semester {semester}: syllabus only</h3>
          <p>
            The course list is available. Unit notes have not been added for
            this semester.
          </p>
          <a className="button secondary" href={semesterUrl(Number(semester))}>
            View semester outline <ArrowRight size={15} />
          </a>
        </div>
      )}
      <div className="view-all-line">
        <span />
        <a className="text-link" href="#/semesters">
          View all semesters <ArrowRight size={15} />
        </a>
        <span />
      </div>
    </section>
  );
}

function SemesterSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="semester-select">
      <SlidersHorizontal size={15} />
      <select
        aria-label="Filter by semester"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="all">All semesters</option>
        {Array.from({ length: 8 }, (_, i) => (
          <option key={i} value={i + 1}>
            Semester {i + 1}
          </option>
        ))}
      </select>
      <ChevronDown size={14} />
    </label>
  );
}
