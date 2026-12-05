import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Check, X } from "lucide-react";
import { unitDestination } from "../data/lessonAliases";

interface LearningState {
  savedSubjects: string[];
  savedTopics: string[];
  completed: string[];
  recent: string[];
}
type Collection = "savedSubjects" | "savedTopics" | "completed";
const empty: LearningState = {
  savedSubjects: [],
  savedTopics: [],
  completed: [],
  recent: [],
};
const storageKey = "fwu-bca-hub-learning-v1";

function readLearning(): LearningState {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!data || typeof data !== "object") return empty;
    const read = (key: keyof LearningState): string[] =>
      Array.isArray(data[key])
        ? data[key].filter((v: unknown) => typeof v === "string")
        : [];
    const unique = (values: string[]) => [...new Set(values)];
    const completed = read("completed");
    const retired = completed.filter((id) => unitDestination(id) !== id);
    return {
      savedSubjects: unique(read("savedSubjects")),
      savedTopics: unique(read("savedTopics").map(unitDestination)),
      recent: unique(
        [...read("recent"), ...retired].map(unitDestination),
      ).slice(0, 12),
      completed: unique(completed.filter((id) => unitDestination(id) === id)),
    };
  } catch {
    return empty;
  }
}

interface LearningContextValue extends LearningState {
  toggle: (collection: Collection, key: string) => void;
  visit: (key: string) => void;
}
const LearningContext = createContext<LearningContextValue | null>(null);
export function useLearning() {
  const value = useContext(LearningContext);
  if (!value) throw new Error("LearningProvider is required");
  return value;
}

export function LearningProvider({ children }: { children: ReactNode }) {
  const [learning, setLearning] = useState<LearningState>(readLearning);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(learning));
    } catch {
      setNotice(
        "Storage is unavailable. Your progress will last for this session.",
      );
    }
  }, [learning]);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);
  const toggle = (collection: Collection, key: string) => {
    const exists = learning[collection].includes(key);
    setLearning((s) => ({
      ...s,
      [collection]: exists
        ? s[collection].filter((id) => id !== key)
        : [...s[collection], key],
    }));
    setNotice(
      collection === "completed"
        ? exists
          ? "Topic marked as unread"
          : "Topic completed. Progress saved!"
        : exists
          ? "Removed from your bookmarks"
          : "Saved to your bookmarks",
    );
  };
  const visit = useCallback((key: string) => {
    setLearning((s) =>
      s.recent[0] === key
        ? s
        : {
            ...s,
            recent: [key, ...s.recent.filter((id) => id !== key)].slice(0, 12),
          },
    );
  }, []);
  return (
    <LearningContext.Provider value={{ ...learning, toggle, visit }}>
      {children}
      {notice && (
        <div className="toast" role="status">
          <span className="toast-check">
            <Check size={14} />
          </span>
          {notice}
          <button
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
          >
            <X size={15} />
          </button>
        </div>
      )}
    </LearningContext.Provider>
  );
}
