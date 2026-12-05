import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize,
  Minus,
  Plus,
  X,
} from "lucide-react";
export interface GalleryPhoto {
  id: string;
  title: string;
  subject: string;
  url: string;
  downloadUrl: string;
}

export function PhotoLightbox({
  photos,
  initial,
  onClose,
}: {
  photos: GalleryPhoto[];
  initial: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initial),
    [zoom, setZoom] = useState(1),
    [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    scroller = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const file = photos[index];
  useEffect(() => {
    const el = dialog.current;
    const trigger = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el?.showModal();
    return () => {
      el?.close();
      document.body.style.overflow = overflow;
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    setZoom(1);
    setFailed(false);
    scroller.current?.scrollTo(0, 0);
  }, [index]);
  const move = (n: number) =>
    setIndex((i) => (i + n + photos.length) % photos.length);
  const scale = (n: number) => setZoom((z) => Math.min(3, Math.max(1, z + n)));
  if (!file) return null;
  return (
    <dialog
      className="photo-dialog"
      ref={dialog}
      aria-label="Study photo gallery"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Tab") {
          const controls = Array.from(
            e.currentTarget.querySelectorAll<HTMLElement>(
              "button:not(:disabled), a[href]",
            ),
          ).filter((el) => el.getClientRects().length > 0);
          const first = controls[0],
            last = controls[controls.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          move(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          move(-1);
        } else if (e.key === "+" || e.key === "=") {
          e.preventDefault();
          scale(0.5);
        } else if (e.key === "-") {
          e.preventDefault();
          scale(-0.5);
        } else if (e.key === "0") {
          e.preventDefault();
          setZoom(1);
        }
      }}
    >
      <div className="photo-lightbox">
        <header className="photo-top">
          <div>
            <p className="eyebrow">{file.subject}</p>
            <h2>{file.title}</h2>
          </div>
          <button
            autoFocus
            className="icon-button"
            aria-label="Close gallery"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </header>
        <div className="photo-stage">
          <div
            className="photo-scroll"
            ref={scroller}
            style={{ touchAction: zoom === 1 ? "pan-y" : "pan-x pan-y" }}
            onTouchStart={(e) => {
              start.current =
                e.touches.length === 1
                  ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
                  : null;
            }}
            onTouchCancel={() => {
              start.current = null;
            }}
            onTouchEnd={(e) => {
              const p = start.current;
              start.current = null;
              if (!p || zoom !== 1 || !e.changedTouches[0]) return;
              const dx = e.changedTouches[0].clientX - p.x,
                dy = e.changedTouches[0].clientY - p.y;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5)
                move(dx < 0 ? 1 : -1);
            }}
          >
            {failed ? (
              <p className="photo-error" role="status">
                This picture could not be displayed. Use Download below to save
                the file.
              </p>
            ) : (
              <div
                className="photo-canvas"
                style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}
              >
                <img
                  key={file.id}
                  src={file.url}
                  alt={file.title}
                  draggable={false}
                  onError={() => setFailed(true)}
                  onDoubleClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
                />
              </div>
            )}
          </div>
        </div>
        <div className="photo-tools">
          <div className="photo-page-controls">
            <button
              className="icon-button"
              aria-label="Previous photo"
              disabled={photos.length < 2}
              onClick={() => move(-1)}
            >
              <ChevronLeft size={20} />
            </button>
            <span aria-live="polite">
              {index + 1} / {photos.length}
            </span>
            <button
              className="icon-button"
              aria-label="Next photo"
              disabled={photos.length < 2}
              onClick={() => move(1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="photo-zoom-controls">
            <button
              className="icon-button"
              aria-label="Zoom out"
              disabled={zoom <= 1}
              onClick={() => scale(-0.5)}
            >
              <Minus size={16} />
            </button>
            <output aria-live="polite" aria-label="Zoom level">
              {zoom * 100}%
            </output>
            <button
              className="icon-button"
              aria-label="Zoom in"
              disabled={zoom >= 3}
              onClick={() => scale(0.5)}
            >
              <Plus size={16} />
            </button>
            <button
              className="icon-button"
              aria-label="Fit photo to screen"
              onClick={() => setZoom(1)}
            >
              <Maximize size={15} />
            </button>
          </div>
          <a
            className="icon-button"
            href={file.downloadUrl}
            download
            aria-label="Download photo"
          >
            <Download size={17} />
          </a>
        </div>
        {photos.length > 1 && (
          <nav className="photo-filmstrip" aria-label="Choose photo">
            {photos.map((f, i) => (
              <button
                key={f.id}
                className={i === index ? "active" : ""}
                aria-current={i === index ? "true" : undefined}
                onClick={() => setIndex(i)}
                aria-label={`View photo ${i + 1}: ${f.title}`}
              >
                <img loading="lazy" src={f.url} alt="" />
              </button>
            ))}
          </nav>
        )}
      </div>
    </dialog>
  );
}
