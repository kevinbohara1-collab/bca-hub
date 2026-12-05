import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, FileText } from "lucide-react";
import { Header, SearchDialog } from "./components/Navigation";
import { Hero, SubjectLibrary } from "./components/Catalog";
import { LearningProvider } from "./components/LearningState";
import { Brand } from "./components/Artwork";
import { Semesters, semesterSelection } from "./components/Semesters";
import { MyLearning } from "./components/MyLearning";
import { allTopics, lessonUrl, subjectUrl } from "./data/subjects";
import { unitDestination } from "./data/lessonAliases";
import { StudyNotes } from "./components/StudyNotes";

function StarterTopics() {
  const picks = [
    "computer-fundamentals/unit-1",
    "python-programming/unit-1",
    "database-management/unit-3",
  ].flatMap((key) => allTopics.filter((t) => t.key === key));
  return (
    <section className="starter-section">
      <div className="shell">
        <p className="eyebrow">
          <span className="eyebrow-line" />A starting point
        </p>
        <h2>Begin with a topic</h2>
        <div className="starter-links">
          {picks.map(({ subject, topic, key }) => (
            <a
              key={key}
              className={`starter-link theme-${subject.theme}`}
              href={lessonUrl(subject.id, topic.id)}
            >
              <span className="starter-icon">
                <FileText size={21} />
              </span>
              <span>
                <small>{subject.title}</small>
                <strong>{topic.title}</strong>
              </span>
              <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const hashPath = () =>
  window.location.hash.replace(/^#\/?/, "").replace(/\/+$/, "");

function canonicalPath(path: string): string {
  if (["subjects", "resources", "resources/syllabus"].includes(path))
    return "semesters";
  const [page, id, topic, ...extra] = path.split("/");
  if (!id || extra.length) return path;
  if (page === "subject" && !topic) return subjectUrl(id).slice(2);
  if (page === "learn" && topic) {
    const [subjectId, unitId] = unitDestination(`${id}/${topic}`).split("/");
    return lessonUrl(subjectId, unitId).slice(2);
  }
  return path;
}

function StudyHub() {
  const [route, setRoute] = useState(() => canonicalPath(hashPath()));
  const previousRoute = useRef(route);
  const [search, setSearch] = useState(false);
  const closeSearch = useCallback(() => setSearch(false), []);
  useEffect(() => {
    const change = () => {
      const path = hashPath();
      const next = canonicalPath(path);
      // Replace obsolete addresses so Back does not get stuck in a redirect.
      if (next !== path)
        window.history.replaceState(window.history.state, "", `#/${next}`);
      setRoute(next);
      setSearch(false);
    };
    change();
    const shortcut = (event: KeyboardEvent) => {
      if (document.querySelector("dialog[open]:not(.search-dialog)")) return;
      const typing = (event.target as HTMLElement)?.closest(
        "input, textarea, select, [contenteditable=true]",
      );
      if (
        ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") ||
        (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey)
      ) {
        event.preventDefault();
        setSearch((v) => !v);
      }
    };
    window.addEventListener("hashchange", change);
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("hashchange", change);
      window.removeEventListener("keydown", shortcut);
    };
  }, []);
  const [page = ""] = route.split("/");
  const selection = page === "semesters" ? semesterSelection(route) : null;
  const title = !page
    ? "Far Western University Study Space"
    : page === "notes"
      ? "Student Notes"
      : selection
        ? `${selection.unit?.title ?? selection.subject?.officialTitle ?? "Semesters"} | Semester ${selection.semester}`
        : page === "learning"
          ? "My Progress"
          : "Page not found";
  useEffect(() => {
    document.title = `${title} | BCA Hub`;
    if (previousRoute.current !== route)
      document.getElementById("main-content")?.focus({ preventScroll: true });
    previousRoute.current = route;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route, title]);
  let content;
  if (!page)
    content = (
      <>
        <Hero />
        <SubjectLibrary />
        <StarterTopics />
      </>
    );
  else if (selection) content = <Semesters selection={selection} />;
  else if (page === "notes") content = <StudyNotes />;
  else if (page === "learning") content = <MyLearning />;
  else
    content = (
      <div className="shell empty-state not-found">
        <BookOpen size={34} />
        <h1>This page isn't in the library</h1>
        <p>
          The link may have changed. Choose a semester to find your unit notes.
        </p>
        <a className="button primary" href="#/semesters">
          Explore semesters
          <ArrowRight size={16} />
        </a>
      </div>
    );
  return (
    <div
      className={`app-frame${page === "semesters" ? " semester-route" : ""}`}
    >
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        Skip to content
      </a>
      <Header page={page} onSearch={() => setSearch(true)} />
      <main id="main-content" tabIndex={-1}>
        {content}
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div>
            <Brand compact />
            <p>An independent study space for FWU BCA students.</p>
            <p className="maker-credit">
              Created by <strong>Bhushan Bohara</strong>
            </p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#/">Home</a>
            <a href="#/semesters">Semesters</a>
            <a href="#/notes">Student Notes</a>
            <a href="#/learning">My Progress</a>
            <a href="https://fwu.edu.np/" target="_blank" rel="noreferrer">
              University website
              <ArrowUpRight size={14} />
            </a>
          </nav>
        </div>
      </footer>
      <SearchDialog open={search} onClose={closeSearch} />
    </div>
  );
}

export default function App() {
  return (
    <LearningProvider>
      <StudyHub />
    </LearningProvider>
  );
}
