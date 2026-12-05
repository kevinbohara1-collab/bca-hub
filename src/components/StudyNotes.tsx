import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  CloudUpload,
  Files,
  Info,
  RotateCw,
  Search,
  Upload,
  X,
} from "lucide-react";
import { Breadcrumbs } from "./StudyPages";
import { CourseArt } from "./Artwork";
import {
  communityCourses,
  type CommunityCourse,
} from "../data/communityCourses";
import { uploadsConfigured } from "../config";
import { UploadNotesDialog } from "./UploadNotesDialog";
import { PublishedNotes, ReportDialog } from "./PublishedNotes";
import { subjectCounts } from "../lib/noteQueries";
import type { SharedNote } from "../lib/supabase";

export function UploadControl({
  course,
  enabled,
  onClick,
}: {
  course?: CommunityCourse;
  enabled: boolean;
  onClick: () => void;
}) {
  const hint = enabled
    ? course
      ? `Upload notes for ${course.title}`
      : "Share a PDF or photo"
    : "Uploads are not set up yet";
  return (
    <span
      className="upload-tip"
      title={hint}
      tabIndex={enabled ? undefined : 0}
      aria-label={enabled ? undefined : hint}
    >
      <button
        type="button"
        className={course ? "subject-upload" : "button primary share-button"}
        disabled={!enabled}
        title={hint}
        onClick={onClick}
        aria-label={
          course ? `Upload notes for ${course.title}` : "Upload notes"
        }
      >
        {course ? (
          <Upload size={16} />
        ) : (
          <>
            <CloudUpload size={18} />
            Upload notes
          </>
        )}
      </button>
    </span>
  );
}

function SubjectShelf({
  course,
  count,
  total,
  search,
  revision,
  onUpload,
  onReport,
}: {
  course: CommunityCourse;
  count: number;
  total: number;
  search: string;
  revision: number;
  onUpload: () => void;
  onReport: (n: SharedNote) => void;
}) {
  const [expanded, setExpanded] = useState(true),
    [near, setNear] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!count || near) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "350px" },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [count, near]);
  return (
    <section
      ref={ref}
      id={`community-course-${encodeURIComponent(course.code)}`}
      tabIndex={-1}
      className={`community-course theme-${course.theme} ${count ? "with-files" : ""}`}
      aria-label={`${course.title}, ${total} files`}
    >
      <div className="community-course-top">
        <CourseArt art={course.art} />
        <UploadControl
          course={course}
          enabled={uploadsConfigured}
          onClick={onUpload}
        />
      </div>
      <p className="community-code">{course.code}</p>
      <h3>{course.title}</h3>
      {!count && (
        <p className="community-empty">No notes yet. Be the first to upload.</p>
      )}
      <div className="community-count">
        <Files size={14} />
        {count === total
          ? `${total} ${total === 1 ? "file" : "files"}`
          : `${count} of ${total} files`}
        {count > 0 && (
          <button
            className="shelf-toggle"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Hide files" : "Show files"}
            <ChevronDown size={13} />
          </button>
        )}
      </div>
      {count > 0 &&
        expanded &&
        (near ? (
          <PublishedNotes
            course={course}
            search={search}
            revision={revision}
            onReport={onReport}
          />
        ) : (
          <div
            className="note-skeleton"
            aria-label="Loading notes when in view"
          />
        ))}
    </section>
  );
}

export function StudyNotes() {
  const [newCourse, setNewCourse] = useState("");
  const [semester, setSemester] = useState(0),
    [text, setText] = useState(""),
    [query, setQuery] = useState("");
  const [upload, setUpload] = useState<{ course?: CommunityCourse } | null>(
      null,
    ),
    [report, setReport] = useState<SharedNote | null>(null),
    [notice, setNotice] = useState("");
  const [revision, setRevision] = useState(0),
    [totals, setTotals] = useState<Record<string, number>>({}),
    [matches, setMatches] = useState<Record<string, number>>({}),
    [busy, setBusy] = useState(uploadsConfigured),
    [error, setError] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setQuery(text.trim()), 200);
    return () => clearTimeout(t);
  }, [text]);
  useEffect(() => {
    if (!uploadsConfigured) return;
    let last = Date.now();
    const refresh = () => {
      if (
        document.visibilityState === "visible" &&
        Date.now() - last >= 30000
      ) {
        last = Date.now();
        setRevision((r) => r + 1);
      }
    };
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  useEffect(() => {
    if (!uploadsConfigured) return;
    const ctl = new AbortController();
    setBusy(true);
    setError("");
    const every = subjectCounts("", ctl.signal);
    Promise.all([every, query ? subjectCounts(query, ctl.signal) : every])
      .then(([all, matching]) => {
        if (!ctl.signal.aborted) {
          setTotals(all);
          setMatches(matching);
        }
      })
      .catch((err) => {
        if (!ctl.signal.aborted)
          setError(
            err instanceof Error ? err.message : "Cannot load shared notes.",
          );
      })
      .finally(() => {
        if (!ctl.signal.aborted) setBusy(false);
      });
    return () => ctl.abort();
  }, [query, revision]);
  useEffect(() => {
    if (!newCourse || upload || busy || error) return;
    const shelf = document.getElementById(
      `community-course-${encodeURIComponent(newCourse)}`,
    );
    if (shelf) {
      shelf.focus({ preventScroll: true });
      shelf.scrollIntoView({ block: "start", behavior: "instant" });
      setNewCourse("");
    }
  }, [newCourse, upload, busy, error]);
  const nameMatches = (c: CommunityCourse) =>
    `${c.title} ${c.code}`.toLowerCase().includes(query.toLowerCase());
  const shown = communityCourses.filter(
    (c) =>
      (!semester || semester === c.semester) &&
      (!query || nameMatches(c) || (matches[c.code] || 0) > 0),
  );
  const semesters = [...new Set(shown.map((c) => c.semester))];
  return (
    <div className="shell community-page">
      <Breadcrumbs items={[{ title: "Student Notes" }]} />
      <div className="community-intro">
        <div className="page-intro">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Student library
          </p>
          <h1>Student Notes</h1>
          <p>
            Share your own readings, handwritten notes, and revision sheets with
            your classmates.
          </p>
        </div>
        <div className="community-share">
          <UploadControl
            enabled={uploadsConfigured}
            onClick={() => setUpload({})}
          />
          {!uploadsConfigured && <p>Uploads are not set up yet</p>}
        </div>
      </div>
      <aside
        className="sharing-privacy"
        aria-label="Student uploads and privacy"
      >
        <Info size={16} />
        <p>
          Notes are uploaded by students and are not reviewed or endorsed by Far
          Western University. Do not upload private information. To request
          removal of a file, use Report.
        </p>
      </aside>
      <div className="community-toolbar">
        <label className="community-search">
          <Search size={17} />
          <input
            aria-label="Search notes by title or subject"
            maxLength={100}
            placeholder="Search by note title or subject..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          {text && (
            <button
              className="clear-query"
              aria-label="Clear notes search"
              onClick={() => setText("")}
            >
              <X size={14} />
            </button>
          )}
        </label>
      </div>
      <div
        className="community-filters"
        role="group"
        aria-label="Filter by semester"
      >
        {Array.from({ length: 9 }, (_, n) => (
          <button
            key={n}
            type="button"
            aria-pressed={semester === n}
            className={semester === n ? "active" : ""}
            onClick={() => setSemester(n)}
          >
            {n ? `Semester ${n}` : "All"}
          </button>
        ))}
      </div>
      {notice && (
        <div className="community-notice" role="status">
          <span>{notice}</span>
          <button
            className="icon-button"
            aria-label="Dismiss message"
            onClick={() => setNotice("")}
          >
            <X size={14} />
          </button>
        </div>
      )}
      {busy ? (
        <div className="community-loading" role="status">
          <p>Loading shared notes...</p>
          <div className="community-grid">
            {[0, 1, 2].map((i) => (
              <div className="note-skeleton" key={i} />
            ))}
          </div>
        </div>
      ) : error ? (
        <div className="community-error" role="alert">
          <p>{error}</p>
          <button
            className="button secondary"
            onClick={() => setRevision((r) => r + 1)}
          >
            <RotateCw size={14} />
            Retry
          </button>
        </div>
      ) : !shown.length ? (
        <div className="empty-state">
          <Search size={26} />
          <h2>No matching notes or subjects</h2>
          <p>Try a different title, subject, or semester.</p>
          <button
            className="button secondary"
            onClick={() => {
              setText("");
              setSemester(0);
            }}
          >
            Reset search
          </button>
        </div>
      ) : (
        semesters.map((n) => (
          <section
            className="community-semester"
            key={n}
            aria-labelledby={`semester-${n}`}
          >
            <h2 id={`semester-${n}`}>Semester {n}</h2>
            <div className="community-grid">
              {shown
                .filter((c) => c.semester === n)
                .map((c) => (
                  <SubjectShelf
                    key={c.code}
                    course={c}
                    total={totals[c.code] || 0}
                    count={(nameMatches(c) ? totals : matches)[c.code] || 0}
                    search={nameMatches(c) ? "" : query}
                    revision={revision}
                    onUpload={() => setUpload({ course: c })}
                    onReport={setReport}
                  />
                ))}
            </div>
          </section>
        ))
      )}
      {upload && (
        <UploadNotesDialog
          course={upload.course}
          semester={semester}
          onClose={() => setUpload(null)}
          onSaved={(result, code) => {
            if (result.status === "published") {
              setNewCourse(code);
              setText("");
              const subject = communityCourses.find((c) => c.code === code);
              if (subject) setSemester(subject.semester);
              setRevision((r) => r + 1);
            }
          }}
        />
      )}
      {report && (
        <ReportDialog
          note={report}
          onClose={() => setReport(null)}
          onReported={(message) => {
            setReport(null);
            setNotice(message);
            setRevision((r) => r + 1);
          }}
        />
      )}
    </div>
  );
}
