import {
  ChartNoAxesCombined,
  Cloud,
  GitBranch,
  Layers3,
  ListChecks,
  Network,
  Radical,
  type LucideIcon,
} from "lucide-react";
import type { Art } from "../data/types";

export function BookMark({ small = false }: { small?: boolean }) {
  return (
    <svg
      width={small ? 32 : 44}
      height={small ? 32 : 44}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="m3 15 19 6v21L3 35z" fill="var(--logo-light)" />
      <path d="m45 15-19 6v21l19-7z" fill="var(--logo-deep)" />
      <path d="M7 8c6 0 12 3 16 7v23c-4-5-10-8-16-9z" fill="var(--logo-mid)" />
      <path d="M41 8c-6 0-12 3-16 7v23c4-5 10-8 16-9z" fill="var(--logo-pale)" />
      <path d="M12 4c5 1 9 4 11 8v19c-3-5-7-8-11-9z" fill="var(--logo-light-2)" />
      <path d="M36 4c-5 1-9 4-11 8v19c3-5 7-8 11-9z" fill="var(--logo-dark)" />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={`brand ${compact ? "brand-compact" : ""}`}
      href="#/"
      aria-label="BCA Hub home"
      onClick={() => {
        if (!window.location.hash || window.location.hash === "#/")
          window.scrollTo({ top: 0, behavior: "instant" });
      }}
    >
      <BookMark small={compact} />
      <span className="brand-type">
        <span className="brand-name">
          BCA <span>Hub</span>
        </span>
        {!compact && (
          <span className="brand-subtitle">Far Western University</span>
        )}
      </span>
    </a>
  );
}

const extraArtwork: Partial<Record<Art, LucideIcon>> = {
  tree: GitBranch,
  math: Radical,
  network: Network,
  layers: Layers3,
  chart: ChartNoAxesCombined,
  plan: ListChecks,
  cloud: Cloud,
};

export function CourseArt({ art }: { art: Art }) {
  const ink = "var(--art-ink)",
    mid = "var(--art-mid)",
    light = "var(--art-light)",
    pale = "var(--art-pale)";
  const common = {
    stroke: ink,
    strokeWidth: 1.8,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };
  const Other = extraArtwork[art];
  return (
    <svg
      viewBox="0 0 104 80"
      className="course-art"
      fill="none"
      aria-hidden="true"
    >
      <ellipse cx="51" cy="69" rx="40" ry="5" fill={mid} opacity=".16" />
      {art === "computer" && (
        <g {...common}>
          <path d="m41 51-1 12-10 3 16 6 22-6-13-4 1-11z" fill={mid} />
          <path d="m30 66 16 4 22-4v3l-22 6-16-6z" fill={light} />
          <path d="m9 17 60-9 8 5-1 39-61 10-7-5z" fill={mid} />
          <path d="m15 21 62-8-1 39-61 10z" fill={light} />
          <path d="m21 25 49-7-1 28-49 7z" fill={ink} />
          <path
            d="m23 46 14-13 9 6 10-14 11 15-1 4-44 6z"
            stroke="none"
            fill={mid}
          />
          <path
            d="m24 48 17-10 10 5 8-8 8 5v4l-44 7z"
            stroke="none"
            fill={light}
          />
          <circle cx="32" cy="31" r="3" stroke="none" fill={pale} />
          <path d="m44 55 5-1" />
          <path d="m61 62 24-4 10 6-25 5z" fill={pale} />
          <path d="m69 63 14-2m-11 4 14-2" strokeWidth="1.2" />
        </g>
      )}
      {art === "code" && (
        <g {...common}>
          <rect
            x="20"
            y="10"
            width="63"
            height="48"
            rx="5"
            fill={mid}
            transform="rotate(6 20 10)"
          />
          <rect
            x="10"
            y="17"
            width="68"
            height="49"
            rx="4.5"
            fill={light}
            transform="rotate(-5 10 17)"
          />
          <path d="m11 28 67-6" />
          <path
            d="m39 38-9 8 10 5m17-15 8 5-8 8m-7-13-5 16"
            fill="none"
            strokeWidth="3.5"
          />
          <circle cx="17" cy="22" r="1.3" fill={ink} stroke="none" />
          <circle cx="22" cy="21.5" r="1.3" fill={ink} stroke="none" />
          <circle cx="27" cy="21" r="1.3" fill={ink} stroke="none" />
          <path
            d="m86 48 1.5 3.5L91 53l-3.5 1.5L86 58l-1.5-3.5L81 53l3.5-1.5z"
            stroke="none"
            fill={mid}
          />
        </g>
      )}
      {art === "database" && (
        <g {...common}>
          <path d="M19 47v12c0 7 11 12 25 12s25-5 25-12V47" fill={mid} />
          <ellipse cx="44" cy="47" rx="25" ry="11" fill={light} />
          <path d="M19 32v13c0 7 11 12 25 12s25-5 25-12V32" fill={mid} />
          <ellipse cx="44" cy="32" rx="25" ry="11" fill={light} />
          <path d="M19 18v13c0 7 11 12 25 12s25-5 25-12V18" fill={mid} />
          <ellipse cx="44" cy="18" rx="25" ry="10.5" fill={light} />
          <path d="M27 17c3-3 9-5 15-5" stroke={pale} strokeWidth="3" />
          <path
            d="m26 30 2 1m-2 13 2 1m-2 13 2 1"
            stroke={pale}
            strokeWidth="3"
          />
          <path d="M71 35h10v15h8" stroke={ink} strokeWidth="2" />
          <rect x="85" y="46" width="8" height="8" rx="2" fill={light} />
        </g>
      )}
      {art === "web" && (
        <g {...common}>
          <path d="m24 12 58 7-3 41-58-7z" fill={mid} />
          <path d="m12 20 57-9 6 43-57 9z" fill={pale} />
          <path d="m12 20 57-9 1.5 11-57 9z" fill={mid} />
          <circle cx="19" cy="24" r="1" fill={ink} />
          <circle cx="24" cy="23" r="1" fill={ink} />
          <circle cx="29" cy="22.5" r="1" fill={ink} />
          <path d="m21 36 19-3 2 15-19 3z" fill={light} />
          <path d="m24 47 5-8 5 4 3-5 3 8z" fill={mid} stroke="none" />
          <path d="m46 33 17-3m-16 9 13-2m-13 8 15-2" />
          <rect x="54" y="47" width="35" height="23" rx="4" fill={ink} />
          <path
            d="m65 54-5 4 5 4m13-8 5 4-5 4m-5-10-4 12"
            stroke={pale}
            strokeWidth="2"
          />
        </g>
      )}
      {Other && (
        <g {...common}>
          <path d="m16 21 50-10 15 9-1 39-50 10-15-10z" fill={mid} />
          <path d="m29 28 52-8-1 39-50 10z" fill={light} />
          <g transform="translate(37 28) rotate(-8 16 16)">
            <Other width="34" height="34" stroke={ink} strokeWidth="1.6" />
          </g>
        </g>
      )}
    </svg>
  );
}
