import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  FileText,
  Flag,
  Image as ImageIcon,
  LoaderCircle,
  RotateCw,
  X,
} from "lucide-react";
import {
  objectUrl,
  reportNote,
  REPORT_REASONS,
  type ReportReason,
  type SharedNote,
} from "../lib/supabase";
import { prettySize } from "../lib/noteUploads";
import { subjectPage, subjectPhotos } from "../lib/noteQueries";
import type { CommunityCourse } from "../data/communityCourses";
import { AppDialog } from "./AppDialog";
import { PhotoLightbox, type GalleryPhoto } from "./PhotoLightbox";

const dateLabel = (stamp: string) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(stamp));

export function ReportDialog({
  note,
  onClose,
  onReported,
}: {
  note: SharedNote;
  onClose: () => void;
  onReported: (message: string) => void;
}) {
  const [reason, setReason] = useState<ReportReason | "">(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const active = useRef(true);
  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
    };
  }, []);
  return (
    <AppDialog
      labelId="report-title"
      onClose={onClose}
      className="report-dialog"
    >
      <div className="dialog-header">
        <div>
          <p className="eyebrow">
            <Flag size={13} />
            Community review
          </p>
          <h2 id="report-title">Report this note</h2>
        </div>
        <button
          className="icon-button"
          aria-label="Close report"
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!reason || busy) return;
          setBusy(true);
          setError("");
          try {
            const result = await reportNote(note.id, reason);
            onReported(
              result === "already_reported"
                ? "Thank you. You have already reported this note."
                : result === "unavailable"
                  ? "This note is no longer available."
                  : "Thank you for reporting this note. The site owner can review your report.",
            );
          } catch (err) {
            if (active.current)
              setError(
                err instanceof Error
                  ? err.message
                  : "Reporting failed. Try again.",
              );
          } finally {
            if (active.current) setBusy(false);
          }
        }}
      >
        <div className="upload-form-body">
          <p className="report-note-title">{note.title}</p>
          <fieldset>
            <legend>Why are you reporting this file?</legend>
            {Object.entries(REPORT_REASONS).map(([key, label]) => (
              <label className="report-choice" key={key}>
                <input
                  type="radio"
                  name="report-reason"
                  checked={reason === key}
                  onChange={() => setReason(key as ReportReason)}
                />
                {label}
              </label>
            ))}
          </fieldset>
          {error && (
            <p className="upload-errors" role="alert">
              {error}
            </p>
          )}
        </div>
        <div className="upload-footer">
          <button type="button" onClick={onClose} className="text-link">
            Cancel
          </button>
          <button
            type="submit"
            className="button primary"
            disabled={!reason || busy}
          >
            <Flag size={14} />
            {busy ? "Submitting..." : "Submit report"}
          </button>
        </div>
      </form>
    </AppDialog>
  );
}

function Thumbnail({ note }: { note: SharedNote }) {
  const [failed, setFailed] = useState(false);
  return note.file_type === "image" && !failed ? (
    <img
      className="shared-thumb"
      src={objectUrl(note)}
      alt={note.title}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  ) : (
    <div className="document-preview">
      {note.file_type === "pdf" ? (
        <>
          <FileText size={36} strokeWidth={1.25} />
          <span>PDF document</span>
        </>
      ) : (
        <>
          <ImageIcon size={29} />
          <span>Photo preview unavailable</span>
        </>
      )}
    </div>
  );
}
function PdfPreview({
  note,
  onClose,
}: {
  note: SharedNote;
  onClose: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [note.id]);
  return (
    <section
      className="shared-pdf"
      ref={ref}
      tabIndex={-1}
      aria-label={`PDF preview: ${note.title}`}
    >
      <header>
        <div>
          <p className="eyebrow">
            <FileText size={13} />
            PDF reader
          </p>
          <h4>{note.title}</h4>
        </div>
        <div className="reader-tools">
          <a
            className="button secondary"
            href={objectUrl(note)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in new tab
            <ArrowUpRight size={13} />
          </a>
          <a className="button secondary" href={objectUrl(note, true)} download>
            Download
            <Download size={14} />
          </a>
          <button
            className="icon-button"
            aria-label="Close PDF viewer"
            onClick={onClose}
          >
            <X size={17} />
          </button>
        </div>
      </header>
      <iframe
        title={`Study notes: ${note.title}`}
        src={`${objectUrl(note)}#view=FitH`}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      <p>
        If your browser cannot show this PDF, choose Open in new tab or
        Download.
      </p>
    </section>
  );
}

export function PublishedNotes({
  course,
  search,
  revision,
  onReport,
}: {
  course: CommunityCourse;
  search: string;
  revision: number;
  onReport: (n: SharedNote) => void;
}) {
  const [notes, setNotes] = useState<SharedNote[]>([]),
    [more, setMore] = useState(false),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [retry, setRetry] = useState(0);
  const [pdf, setPdf] = useState<SharedNote | null>(null),
    [gallery, setGallery] = useState<{
      photos: GalleryPhoto[];
      initial: number;
    } | null>(null),
    [opening, setOpening] = useState<string | null>(null),
    [viewError, setViewError] = useState("");
  const controller = useRef<AbortController | null>(null),
    photoCtl = useRef<AbortController | null>(null),
    trigger = useRef<HTMLButtonElement | null>(null);
  const load = useCallback(
    async (cursor: SharedNote | null) => {
      controller.current?.abort();
      const ctl = new AbortController();
      controller.current = ctl;
      setLoading(true);
      setError("");
      try {
        const result = await subjectPage(course, search, cursor, ctl.signal);
        if (ctl.signal.aborted) return;
        setNotes((old) => [
          ...new Map(
            [...(cursor ? old : []), ...result.notes].map((n) => [n.id, n]),
          ).values(),
        ]);
        setMore(result.more);
      } catch (err) {
        if (!ctl.signal.aborted)
          setError(err instanceof Error ? err.message : "Cannot load notes.");
      } finally {
        if (!ctl.signal.aborted) setLoading(false);
      }
    },
    [course, search],
  );
  useEffect(() => {
    setPdf(null);
    setGallery(null);
    setNotes([]);
    setMore(false);
    setOpening(null);
    setViewError("");
    void load(null);
    return () => {
      controller.current?.abort();
      photoCtl.current?.abort();
    };
  }, [load, revision, retry]);
  const close = () => {
    setPdf(null);
    setGallery(null);
    requestAnimationFrame(() =>
      trigger.current?.focus({ preventScroll: true }),
    );
  };
  const open = async (note: SharedNote, button: HTMLButtonElement) => {
    trigger.current = button;
    setViewError("");
    photoCtl.current?.abort();
    if (note.file_type === "pdf") {
      setOpening(null);
      setPdf(note);
      return;
    }
    const ctl = new AbortController();
    photoCtl.current = ctl;
    setOpening(note.id);
    try {
      const all = await subjectPhotos(course, ctl.signal);
      if (ctl.signal.aborted) return;
      const initial = all.findIndex((n) => n.id === note.id);
      if (initial < 0) throw new Error("This photo is no longer available.");
      setGallery({
        photos: all.map((n) => ({
          id: n.id,
          title: n.title,
          subject: course.title,
          url: objectUrl(n),
          downloadUrl: objectUrl(n, true),
        })),
        initial,
      });
    } catch (err) {
      if (!ctl.signal.aborted)
        setViewError(err instanceof Error ? err.message : "Photo unavailable.");
    } finally {
      if (!ctl.signal.aborted) setOpening(null);
    }
  };
  return (
    <div className="subject-files" aria-busy={loading}>
      {loading && !notes.length && (
        <div
          className="note-file-grid"
          role="status"
          aria-label="Loading published files"
        >
          {[0, 1, 2].map((i) => (
            <div key={i} className="note-skeleton" />
          ))}
        </div>
      )}
      {notes.length > 0 && (
        <div className="note-file-grid">
          {notes.map((n) => (
            <article key={n.id} className="shared-file">
              <button
                className="file-open"
                onClick={(e) => void open(n, e.currentTarget)}
                aria-label={`Open ${n.file_type === "pdf" ? "PDF" : "photo"}: ${n.title}`}
              >
                <Thumbnail note={n} />
                <strong>{n.title}</strong>
              </button>
              <div className="file-details">
                <small>Shared by {n.uploader_name || "Anonymous"}</small>
                <small>
                  <time dateTime={n.created_at}>{dateLabel(n.created_at)}</time>{" "}
                  <span>/</span> {prettySize(n.file_size)}
                </small>
              </div>
              <div className="file-bottom">
                <span className="type-label">
                  {n.file_type === "pdf" ? (
                    <FileText size={12} />
                  ) : (
                    <ImageIcon size={12} />
                  )}{" "}
                  {n.file_type === "pdf" ? "PDF" : "Photo"}
                </span>
                <button
                  className="report-link"
                  onClick={() => onReport(n)}
                  aria-label={`Report ${n.title}`}
                >
                  <Flag size={13} />
                  Report
                </button>
              </div>
              {opening === n.id && (
                <p className="gallery-loading" role="status">
                  <LoaderCircle size={13} />
                  Opening gallery...
                </p>
              )}
            </article>
          ))}
        </div>
      )}
      {error && (
        <div className="community-error" role="alert">
          <p>{error}</p>
          <button
            className="text-link"
            onClick={() =>
              notes.length
                ? void load(notes[notes.length - 1])
                : setRetry((i) => i + 1)
            }
          >
            <RotateCw size={14} />
            Retry
          </button>
        </div>
      )}
      {!error && !loading && !notes.length && (
        <p className="empty-files">No published notes match this search.</p>
      )}
      {more && !error && (
        <button
          className="button secondary load-more"
          disabled={loading}
          onClick={() => void load(notes[notes.length - 1])}
        >
          {loading ? "Loading..." : "Load more"}
          <ChevronDown size={14} />
        </button>
      )}
      {viewError && (
        <p role="alert" className="community-error">
          {viewError}
        </p>
      )}
      {pdf && <PdfPreview note={pdf} onClose={close} />}
      {gallery && (
        <PhotoLightbox
          photos={gallery.photos}
          initial={gallery.initial}
          onClose={close}
        />
      )}
    </div>
  );
}
