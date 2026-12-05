import { useState } from "react";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileText,
  Trash2,
} from "lucide-react";
import { allTopics, lessonUrl, subjects } from "../data/subjects";
import { useLearning } from "./LearningState";
import { SubjectCard } from "./Catalog";
import { Breadcrumbs } from "./StudyPages";

export function MyLearning() {
  const [tab, setTab] = useState<"bookmarks" | "recent" | "completed">(
    "bookmarks",
  );
  const { savedSubjects, savedTopics, completed, recent, toggle } =
    useLearning();
  const saved = subjects.filter((s) => savedSubjects.includes(s.id));
  const ids =
    tab === "bookmarks" ? savedTopics : tab === "recent" ? recent : completed;
  const entries = ids
    .map((id) => allTopics.find((t) => t.key === id))
    .filter((t) => t !== undefined);
  const empty = !entries.length && !(tab === "bookmarks" && saved.length);
  const tabs = [
    {
      id: "bookmarks" as const,
      title: "Bookmarks",
      icon: Bookmark,
      count: savedSubjects.length + savedTopics.length,
    },
    {
      id: "recent" as const,
      title: "Recently viewed",
      icon: Clock3,
      count: recent.length,
    },
    {
      id: "completed" as const,
      title: "Completed",
      icon: CheckCircle2,
      count: completed.length,
    },
  ];
  return (
    <div className="shell learning-page">
      <Breadcrumbs items={[{ title: "My Progress" }]} />
      <div className="page-intro">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          Your study space
        </p>
        <h1>My Progress</h1>
        <p>
          Your saved subjects, recent reads, and learning progress, all in one
          place.
        </p>
      </div>
      <div
        className="learning-tabs"
        role="group"
        aria-label="Learning collections"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            aria-pressed={tab === t.id}
            className={tab === t.id ? "active" : ""}
            onClick={() => setTab(t.id)}
          >
            <t.icon size={16} />
            {t.title}
            <span>{t.count}</span>
          </button>
        ))}
      </div>
      {empty ? (
        <div className="empty-state library-empty">
          <div className="empty-icon">
            {tab === "bookmarks" ? (
              <Bookmark size={31} />
            ) : tab === "recent" ? (
              <Clock3 size={31} />
            ) : (
              <CheckCircle2 size={31} />
            )}
          </div>
          <h2>
            {tab === "bookmarks"
              ? "A place for your favourites"
              : tab === "recent"
                ? "Your next read starts here"
                : "Your progress starts with one topic"}
          </h2>
          <p>
            {tab === "bookmarks"
              ? "Save a subject or bookmark a topic as you read. You'll find it waiting here."
              : tab === "recent"
                ? "Open a study note and it will appear here, ready for your next session."
                : "Mark a topic complete after reading it to build your collection of completed notes."}
          </p>
          <a className="button primary" href="#/semesters">
            Explore semesters
            <ArrowRight size={16} />
          </a>
        </div>
      ) : (
        <>
          {tab === "bookmarks" && saved.length > 0 && (
            <section className="saved-section">
              <h2>Saved subjects</h2>
              <div className="subject-grid">
                {saved.map((s, i) => (
                  <SubjectCard subject={s} index={i} key={s.id} />
                ))}
              </div>
            </section>
          )}
          {entries.length > 0 && (
            <section className="saved-section">
              <h2>
                {tab === "bookmarks"
                  ? "Saved topics"
                  : tab === "recent"
                    ? "Recently viewed topics"
                    : "Completed topics"}
              </h2>
              <div className="saved-list">
                {entries.map(({ subject, topic, key }) => (
                  <div className={`saved-row theme-${subject.theme}`} key={key}>
                    <a href={lessonUrl(subject.id, topic.id)}>
                      <span className="saved-topic-icon">
                        {completed.includes(key) ? (
                          <CheckCircle2 size={21} />
                        ) : (
                          <FileText size={21} />
                        )}
                      </span>
                      <span>
                        <strong>{topic.title}</strong>
                        <small>
                          {subject.title} <span>/</span> Semester{" "}
                          {subject.semester}
                        </small>
                      </span>
                      <ChevronRight size={17} />
                    </a>
                    {tab === "bookmarks" && (
                      <button
                        className="icon-button"
                        onClick={() => toggle("savedTopics", key)}
                        aria-label={`Remove ${topic.title} from bookmarks`}
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
      <p className="local-note">
        Your learning is saved in this browser. No account needed.
      </p>
    </div>
  );
}
