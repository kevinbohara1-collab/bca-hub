import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  CloudUpload,
  FileText,
  FolderOpen,
  Upload,
  X,
} from "lucide-react";
import { AppDialog } from "./AppDialog";
import {
  communityCourses,
  type CommunityCourse,
} from "../data/communityCourses";
import {
  checkFile,
  MAX_FILES,
  prettySize,
  remainingUploads,
  sendNote,
  SHARE_AGREEMENT,
  type UploadResult,
} from "../lib/noteUploads";
import { REQUIRE_APPROVAL } from "../config";

interface Item {
  file: File;
  id: string;
  type: "pdf" | "image";
  state: "ready" | "sending" | "saving" | "saved" | "failed";
  progress: number;
  error?: string;
  result?: UploadResult;
}
function Preview({ item }: { item: Item }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    if (item.type !== "image") return;
    const src = URL.createObjectURL(item.file);
    setUrl(src);
    return () => URL.revokeObjectURL(src);
  }, [item.file, item.type]);
  return item.type === "image" && url ? (
    <img
      className="queue-thumb"
      src={url}
      alt={`Preview of ${item.file.name}`}
    />
  ) : (
    <span className="queue-icon">
      <FileText size={21} />
    </span>
  );
}

export function UploadNotesDialog({
  course,
  semester: initialSemester,
  onClose,
  onSaved,
}: {
  course?: CommunityCourse;
  semester: number;
  onClose: () => void;
  onSaved: (result: UploadResult, code: string) => void;
}) {
  const [semester, setSemester] = useState(
      course?.semester || initialSemester || 1,
    ),
    [code, setCode] = useState(course?.code || "");
  const [title, setTitle] = useState(""),
    [name, setName] = useState(""),
    [consent, setConsent] = useState(false),
    [trap, setTrap] = useState("");
  const [items, setItems] = useState<Item[]>([]),
    [errors, setErrors] = useState<string[]>([]),
    [busy, setBusy] = useState(false),
    [checking, setChecking] = useState(false),
    [drag, setDrag] = useState(false),
    [success, setSuccess] = useState(false),
    [allowance, setAllowance] = useState(remainingUploads);
  const input = useRef<HTMLInputElement>(null),
    successButton = useRef<HTMLButtonElement>(null),
    alive = useRef(true),
    controller = useRef<AbortController | null>(null),
    gate = useRef(false),
    validating = useRef(false),
    dragDepth = useRef(0);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      controller.current?.abort();
    };
  }, []);
  const close = () => {
    controller.current?.abort();
    onClose();
  };
  useEffect(() => {
    if (success) successButton.current?.focus({ preventScroll: true });
  }, [success]);
  const patch = (id: string, value: Partial<Item>) => {
    if (alive.current)
      setItems((q) =>
        q.map((item) => (item.id === id ? { ...item, ...value } : item)),
      );
  };
  const addFiles = async (files: File[]) => {
    if (!files.length || gate.current || validating.current) return;
    if (files.length + items.length > MAX_FILES) {
      setErrors([
        "Choose at most 5 files per upload. Remove a file before adding more.",
      ]);
      return;
    }
    validating.current = true;
    setChecking(true);
    setErrors([]);
    const next: Item[] = [],
      issues: string[] = [];
    try {
      for (const file of files) {
        if (
          [...items, ...next].some(
            (item) =>
              item.file.name === file.name &&
              item.file.size === file.size &&
              item.file.lastModified === file.lastModified,
          )
        ) {
          issues.push(`${file.name}: already selected.`);
          continue;
        }
        try {
          const checked = await checkFile(file);
          next.push({
            file,
            id: crypto.randomUUID(),
            type: checked.type,
            state: "ready",
            progress: 0,
          });
        } catch (e) {
          issues.push(
            `${file.name}: ${e instanceof Error ? e.message : "Could not read the file."}`,
          );
        }
      }
      if (alive.current) {
        setItems((q) => [...q, ...next]);
        setErrors(issues);
      }
    } finally {
      validating.current = false;
      if (alive.current) setChecking(false);
    }
  };
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (gate.current || validating.current) return;
    const issues: string[] = [];
    if (
      !communityCourses.some((c) => c.code === code && c.semester === semester)
    )
      issues.push("Choose the subject for these notes.");
    if (!title.trim() || Array.from(title.trim()).length > 100)
      issues.push("Enter a title between 1 and 100 characters.");
    if (Array.from(name.trim()).length > 40)
      issues.push("Your name must be 40 characters or fewer.");
    if (!items.length || items.length > MAX_FILES)
      issues.push("Choose 1 to 5 PDF or photo files.");
    if (!consent || trap)
      issues.push("Confirm the ownership and privacy agreement.");
    if (issues.length) {
      setErrors(issues);
      return;
    }
    setErrors([]);
    setBusy(true);
    gate.current = true;
    const ctl = new AbortController();
    controller.current = ctl;
    let failed = false;
    for (const item of items) {
      if (item.state === "saved") continue;
      if (ctl.signal.aborted) break;
      patch(item.id, { state: "sending", progress: 0, error: undefined });
      try {
        const result = await sendNote(
          item.file,
          item.id,
          {
            semester,
            courseCode: code,
            title: title.trim(),
            name: name.trim(),
            consent,
            website: trap,
            batchSize: items.length,
          },
          ctl.signal,
          (percent, saving) =>
            patch(item.id, {
              progress: percent,
              state: saving ? "saving" : "sending",
            }),
        );
        patch(item.id, { progress: 100, state: "saved", result });
        if (alive.current) onSaved(result, code);
      } catch (err) {
        failed = true;
        if (ctl.signal.aborted) break;
        patch(item.id, {
          state: "failed",
          error:
            err instanceof Error ? err.message : "Could not save this file.",
        });
      }
      if (alive.current) setAllowance(remainingUploads());
    }
    gate.current = false;
    if (alive.current) {
      setBusy(false);
      if (!failed && !ctl.signal.aborted) setSuccess(true);
      else if (!ctl.signal.aborted)
        setErrors([
          "Some files were not saved. Check the messages below. Retry will skip files already saved.",
        ]);
    }
  };
  const locked = busy || items.some((x) => x.state === "saved");
  const candidates = items.filter((x) => x.state !== "saved");
  return (
    <AppDialog labelId="upload-title" onClose={close} className="upload-dialog">
      <div className="dialog-header">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Student library
          </p>
          <h2 id="upload-title">
            {success ? "Notes submitted" : "Upload notes"}
          </h2>
        </div>
        <button
          className="icon-button"
          aria-label="Close upload dialog"
          onClick={close}
        >
          <X size={19} />
        </button>
      </div>
      {success ? (
        <div className="upload-success" role="status">
          <span>
            <CheckCircle2 size={32} />
          </span>
          <h3>
            {items.length} {items.length === 1 ? "file" : "files"} saved
          </h3>
          <p>
            {REQUIRE_APPROVAL
              ? "Your upload is in the review queue. It will appear after review."
              : "Your notes are published and ready to read in this subject."}
          </p>
          <button
            ref={successButton}
            className="button primary"
            onClick={close}
          >
            Back to Student Notes
          </button>
        </div>
      ) : (
        <form
          onSubmit={submit}
          onChangeCapture={() => {
            if (errors.length) setErrors([]);
          }}
          noValidate
        >
          <div className="upload-form-body">
            <p className="upload-lead">
              Share a useful reading or your handwritten pages.
            </p>
            <div className="upload-field-pair">
              <label>
                Semester
                <select
                  value={semester}
                  disabled={locked}
                  onChange={(e) => {
                    setSemester(Number(e.target.value));
                    setCode("");
                  }}
                >
                  {Array.from({ length: 8 }, (_, i) => (
                    <option key={i} value={i + 1}>
                      Semester {i + 1}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Subject
                <select
                  required
                  value={code}
                  disabled={locked}
                  onChange={(e) => setCode(e.target.value)}
                >
                  <option value="">Choose a subject</option>
                  {communityCourses
                    .filter((c) => c.semester === semester)
                    .map((c) => (
                      <option value={c.code} key={c.code}>
                        {c.title} ({c.code})
                      </option>
                    ))}
                </select>
              </label>
            </div>
            <label className="upload-field">
              Title
              <input
                required
                maxLength={100}
                value={title}
                disabled={locked}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Unit 3 Linked List handwritten notes"
              />
            </label>
            <label className="upload-field">
              Your name <small>(optional)</small>
              <input
                maxLength={40}
                value={name}
                disabled={locked}
                onChange={(e) => setName(e.target.value)}
                placeholder="Leave blank to share as Anonymous"
                autoComplete="off"
              />
            </label>
            <div aria-hidden="true" className="upload-honeypot">
              <label>
                Website
                <input
                  name="website"
                  tabIndex={-1}
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                  autoComplete="off"
                />
              </label>
            </div>
            <input
              ref={input}
              type="file"
              className="native-file-input"
              aria-label="Select note files"
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              multiple
              disabled={busy || checking}
              onChange={(e) => {
                void addFiles(Array.from(e.currentTarget.files || []));
                e.currentTarget.value = "";
              }}
            />
            <div
              className={`drop-zone ${drag ? "dragging" : ""}`}
              onDragEnter={(e) => {
                e.preventDefault();
                dragDepth.current++;
                setDrag(true);
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                if (--dragDepth.current <= 0) setDrag(false);
              }}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = "copy";
              }}
              onDrop={(e) => {
                e.preventDefault();
                dragDepth.current = 0;
                setDrag(false);
                void addFiles(Array.from(e.dataTransfer.files));
              }}
            >
              <CloudUpload size={26} strokeWidth={1.5} />
              <strong>Drop your PDF or photos here</strong>
              <p>PDF, JPG, PNG, WebP · Up to 10 MB each</p>
              <button
                type="button"
                className="button secondary"
                disabled={busy || checking || items.length >= 5}
                onClick={() => input.current?.click()}
              >
                <FolderOpen size={15} />
                {checking ? "Checking files..." : "Choose files"}
              </button>
            </div>
            <p className="upload-allowance">
              {items.length}/5 selected <span>/</span> {allowance} of 5 hourly
              uploads available in this browser.
            </p>
            {items.length > 0 && (
              <ul className="upload-queue">
                {items.map((item, i) => (
                  <li key={item.id}>
                    <div className="queue-row">
                      <Preview item={item} />
                      <div>
                        <strong>{item.file.name}</strong>
                        <small>
                          {prettySize(item.file.size)} ·{" "}
                          {item.state === "saved"
                            ? item.result?.status === "pending"
                              ? "Awaiting review"
                              : "Published"
                            : item.state === "saving"
                              ? "Validating and saving..."
                              : item.state === "sending"
                                ? `Sending ${item.progress}%`
                                : item.state === "failed"
                                  ? "Not saved"
                                  : "Ready to upload"}
                        </small>
                      </div>
                      {item.state === "saved" ? (
                        <Check size={17} />
                      ) : (
                        <button
                          type="button"
                          className="icon-button"
                          aria-label={`Remove ${item.file.name}`}
                          disabled={busy}
                          onClick={() => {
                            setItems((q) => q.filter((x) => x.id !== item.id));
                            setErrors([]);
                          }}
                        >
                          <X size={15} />
                        </button>
                      )}
                    </div>
                    {["sending", "saving", "saved"].includes(item.state) && (
                      <progress
                        aria-label={`Upload progress for file ${i + 1}`}
                        max={100}
                        value={item.progress}
                      />
                    )}{" "}
                    {item.error && <p className="queue-error">{item.error}</p>}
                  </li>
                ))}
              </ul>
            )}
            <label className="consent-field">
              <input
                type="checkbox"
                required
                disabled={busy}
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>{SHARE_AGREEMENT}</span>
            </label>
            {errors.length > 0 && (
              <div className="upload-errors" role="alert">
                {errors.map((message, i) => (
                  <p key={i}>{message}</p>
                ))}
              </div>
            )}
          </div>
          <div className="upload-footer">
            <span>
              {busy
                ? "Closing stops any remaining transfers."
                : REQUIRE_APPROVAL
                  ? "Reviewed before publishing"
                  : "Published after file validation"}
            </span>
            <button
              className="button primary"
              type="submit"
              disabled={busy || checking || !candidates.length}
            >
              <Upload size={16} />
              {busy
                ? "Uploading..."
                : items.some((x) => x.state === "failed")
                  ? "Retry unsaved files"
                  : `Upload ${candidates.length || ""} ${candidates.length === 1 ? "file" : "files"}`}
            </button>
          </div>
        </form>
      )}
    </AppDialog>
  );
}
