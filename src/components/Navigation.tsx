import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  ChevronRight,
  CornerDownLeft,
  FileText,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import {
  allTopics,
  lessonUrl,
  subjectUrl,
  unitSubjects,
} from "../data/subjects";
import { Brand } from "./Artwork";

const themeStorageKey = "bca-theme";
type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#0f1a30" : "#1e3f8f");
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Storage may be blocked; the current page still follows the choice.
  }
}

function ThemeToggle({
  theme,
  onToggle,
  mobile = false,
}: {
  theme: Theme;
  onToggle: () => void;
  mobile?: boolean;
}) {
  return (
    <button
      type="button"
      className={mobile ? "mobile-theme-toggle" : "theme-toggle"}
      onClick={onToggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={theme === "dark"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
      {mobile && <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>}
      {mobile && <span className="theme-toggle-state">{theme === "dark" ? "On" : "Off"}</span>}
    </button>
  );
}

const links = [
  ["Home", "", "#/"],
  ["Semesters", "semesters", "#/semesters"],
  ["Student Notes", "notes", "#/notes"],
  ["My Progress", "learning", "#/learning"],
];

export function Header({
  page,
  onSearch,
}: {
  page: string;
  onSearch: () => void;
}) {
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );
  const active = page;
  useEffect(() => setMenu(false), [page]);
  const toggleTheme = () =>
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      return next;
    });
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([title, id, url]) => (
            <a
              key={id}
              href={url}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "page" : undefined}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="search-trigger"
            onClick={onSearch}
            aria-label="Search subjects and topics"
          >
            <Search size={17} />
            <span>Search topics...</span>
            <kbd>/</kbd>
          </button>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            className="mobile-toggle icon-button"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            aria-controls="mobile-menu"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="mobile-menu"
        >
          {links.map(([title, id, url]) => (
            <a
              href={url}
              key={id}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "page" : undefined}
              onClick={() => setMenu(false)}
            >
              {title}
              <ChevronRight size={16} />
            </a>
          ))}
          <div className="mobile-theme-row">
            <span>Appearance</span>
            <ThemeToggle mobile theme={theme} onToggle={toggleTheme} />
          </div>
        </nav>
      )}
    </header>
  );
}

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      dialog.current?.showModal();
      input.current?.focus();
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
    dialog.current?.close();
  }, [open]);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const topics = allTopics
      .filter(({ topic }) => topic.unit)
      .map(({ subject, topic, keywords }) => ({
        title: topic.title,
        subtitle: topic.unit
          ? `${subject.title} / Unit ${topic.unit.number}`
          : subject.title,
        type: "Topic",
        url: lessonUrl(subject.id, topic.id),
        words: keywords,
      }));
    if (!q)
      return [
        "computer-fundamentals",
        "python-programming",
        "database-management",
        "nepali-writing",
        "numerical-methods",
      ].flatMap((id) =>
        topics.filter((t) => t.url === lessonUrl(id, "unit-1")),
      );
    const courses = unitSubjects.map((s) => ({
      title: s.title,
      subtitle: `Semester ${s.semester} / ${s.topics.length} ${s.course ? "units" : "topics"}`,
      type: "Subject",
      url: subjectUrl(s.id),
      words:
        `${s.title} ${s.officialTitle} ${s.code} semester ${s.semester}`.toLowerCase(),
    }));
    const terms = q.split(/\s+/);
    return [...courses, ...topics].filter((item) =>
      terms.every((term) => item.words.includes(term)),
    );
  }, [query]);
  const choose = (url: string) => {
    onClose();
    window.location.hash = url;
  };
  const move = (n: number) => {
    if (!results.length) return;
    const next = (index + n + results.length) % results.length;
    setIndex(next);
    document
      .getElementById(`search-item-${next}`)
      ?.scrollIntoView({ block: "nearest" });
  };
  return (
    <dialog
      ref={dialog}
      className="search-dialog"
      aria-label="Search the study library"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="search-panel">
        <div className="search-input-row">
          <Search size={22} />
          <input
            ref={input}
            aria-label="Search subjects and topics"
            placeholder="Search subjects, topics, or course codes..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded="true"
            aria-controls="search-list"
            aria-activedescendant={
              results[index] ? `search-item-${index}` : undefined
            }
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                move(1);
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                move(-1);
              }
              if (e.key === "Enter" && results[index]) {
                e.preventDefault();
                choose(results[index].url);
              }
            }}
          />
          <button
            className="esc-button"
            onClick={onClose}
            aria-label="Close search"
          >
            Esc
          </button>
        </div>
        <p className="search-caption">
          {query.trim()
            ? `${results.length} ${results.length === 1 ? "result" : "results"} found`
            : "Suggested topics"}
        </p>
        <div
          className="search-list"
          id="search-list"
          role="listbox"
          aria-label="Search results"
        >
          {results.map((r, i) => (
            <button
              key={r.url}
              id={`search-item-${i}`}
              role="option"
              aria-selected={index === i}
              className={`search-result ${index === i ? "selected" : ""}`}
              onMouseEnter={() => setIndex(i)}
              onClick={() => choose(r.url)}
            >
              <span className="result-icon">
                {r.type === "Subject" ? (
                  <BookOpen size={19} />
                ) : (
                  <FileText size={19} />
                )}
              </span>
              <span className="result-copy">
                <strong>{r.title}</strong>
                <small>{r.subtitle}</small>
              </span>
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
        {!results.length && (
          <div className="no-search-results">
            <Search size={26} />
            <h3>No matching results</h3>
            <p>Try a subject, course code, or lesson title.</p>
            <button
              className="text-link"
              onClick={() => {
                setQuery("");
                input.current?.focus();
              }}
            >
              Clear search
            </button>
          </div>
        )}
        <div className="search-help">
          <span>
            <ArrowUp size={12} />
            <ArrowDown size={12} /> to navigate
          </span>
          <span>
            <CornerDownLeft size={13} /> to open
          </span>
          <span>Search BCA Hub</span>
        </div>
      </div>
    </dialog>
  );
}
