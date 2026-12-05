import {
  REQUIRE_APPROVAL,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
  uploadsConfigured,
} from "../config";
import {
  extensionOf,
  HOUR_MS,
  MAX_BYTES,
  MAX_FILES,
  validateBytes,
} from "../../supabase/functions/_shared/file-rules";
export { MAX_BYTES, MAX_FILES };
export const prettySize = (n: number) =>
  n < 1024
    ? `${n} B`
    : n < 1048576
      ? `${Math.max(1, Math.round(n / 1024))} KB`
      : `${(n / 1048576).toFixed(1)} MB`;
export const SHARE_AGREEMENT =
  "These are my own notes or I have permission to share them. I will not upload private information (phone numbers, IDs, exam answers during an exam, etc.).";
export async function checkFile(file: File) {
  if (file.size > MAX_BYTES)
    throw new Error("Each file must be 10 MB or smaller.");
  const [head, tail] = await Promise.all([
    file.slice(0, 32).arrayBuffer(),
    file.slice(Math.max(0, file.size - 2048)).arrayBuffer(),
  ]);
  return validateBytes(
    extensionOf(file.name),
    file.type,
    file.size,
    new Uint8Array(head),
    new Uint8Array(tail),
  );
}
const limitKey = "bca-hub-upload-window-v1";
interface Slot {
  id: string;
  at: number;
}
function currentSlots(): Slot[] {
  const value: unknown = JSON.parse(localStorage.getItem(limitKey) || "[]");
  return Array.isArray(value)
    ? value.filter(
        (s): s is Slot =>
          !!s &&
          typeof s.id === "string" &&
          Number.isFinite(s.at) &&
          s.at > Date.now() - HOUR_MS,
      )
    : [];
}
export function remainingUploads() {
  try {
    return Math.max(0, MAX_FILES - currentSlots().length);
  } catch {
    return 0;
  }
}
async function withQuotaLock<T>(fn: () => T) {
  return navigator.locks ? await navigator.locks.request(limitKey, fn) : fn();
}
export async function reserveBrowserSlot(id: string) {
  await withQuotaLock(() => {
    let slots: Slot[];
    try {
      slots = currentSlots();
    } catch {
      throw new Error(
        "Enable browser storage to track the hourly upload allowance.",
      );
    }
    if (slots.some((s) => s.id === id)) return;
    if (slots.length >= MAX_FILES) {
      const mins = Math.max(
        1,
        Math.ceil(
          (Math.min(...slots.map((s) => s.at)) + HOUR_MS - Date.now()) / 60000,
        ),
      );
      throw new Error(
        `This browser has reached its 5-file hourly limit. Try again in ${mins} minutes.`,
      );
    }
    try {
      localStorage.setItem(
        limitKey,
        JSON.stringify([...slots, { id, at: Date.now() }]),
      );
    } catch {
      throw new Error(
        "Browser storage is unavailable. Enable it before uploading.",
      );
    }
  });
}
export async function releaseBrowserSlot(id: string) {
  try {
    await withQuotaLock(() =>
      localStorage.setItem(
        limitKey,
        JSON.stringify(currentSlots().filter((s) => s.id !== id)),
      ),
    );
  } catch {
    /* Server quota remains authoritative. */
  }
}

interface Details {
  semester: number;
  courseCode: string;
  title: string;
  name: string;
  consent: boolean;
  website: string;
  batchSize: number;
}
export interface UploadResult {
  id: string;
  status: "pending" | "published";
}
export class UploadError extends Error {
  constructor(
    message: string,
    public definiteRejection = false,
  ) {
    super(message);
  }
}
export async function sendNote(
  file: File,
  requestId: string,
  details: Details,
  signal: AbortSignal,
  onProgress: (percent: number, saving: boolean) => void,
): Promise<UploadResult> {
  if (!uploadsConfigured) throw new Error("Uploads are not set up yet");
  await checkFile(file);
  if (signal.aborted) throw new DOMException("Upload cancelled", "AbortError");
  await reserveBrowserSlot(requestId);
  try {
    return await new Promise<UploadResult>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const abort = () => xhr.abort();
      const clean = () => signal.removeEventListener("abort", abort);
      if (signal.aborted) {
        reject(new UploadError("Upload cancelled.", true));
        return;
      }
      xhr.open("POST", `${SUPABASE_URL}/functions/v1/upload-note`);
      xhr.responseType = "json";
      xhr.timeout = 180000;
      xhr.setRequestHeader("apikey", SUPABASE_ANON_KEY);
      xhr.setRequestHeader("Content-Type", "application/octet-stream");
      xhr.setRequestHeader(
        "x-bca-meta",
        encodeURIComponent(
          JSON.stringify({
            ...details,
            requestId,
            extension: extensionOf(file.name),
            mime: file.type,
            expectedApproval: REQUIRE_APPROVAL,
          }),
        ),
      );
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable)
          onProgress(Math.round((e.loaded / e.total) * 100), false);
      };
      xhr.upload.onload = () => onProgress(100, true);
      xhr.onload = () => {
        clean();
        const body = xhr.response;
        if (
          xhr.status >= 200 &&
          xhr.status < 300 &&
          typeof body?.id === "string" &&
          ["pending", "published"].includes(body.status)
        ) {
          resolve({ id: body.id, status: body.status });
          return;
        }
        const fallback =
          xhr.status === 404
            ? "The upload service is not deployed. Ask the site owner to finish Supabase setup."
            : "Upload failed. Please try again.";
        reject(
          new UploadError(
            typeof body?.error === "string"
              ? body.error
              : typeof body?.message === "string"
                ? body.message
                : fallback,
            xhr.status >= 400 && xhr.status < 500 && xhr.status !== 409,
          ),
        );
      };
      xhr.onerror = () => {
        clean();
        reject(
          new UploadError(
            "Could not reach the upload service. Check your connection and retry this file.",
          ),
        );
      };
      xhr.ontimeout = () => {
        clean();
        reject(
          new UploadError(
            "The upload timed out. Retry this file to check its status.",
          ),
        );
      };
      xhr.onabort = () => {
        clean();
        reject(new DOMException("Upload cancelled", "AbortError"));
      };
      signal.addEventListener("abort", abort, { once: true });
      xhr.send(file);
    });
  } catch (error) {
    // Keep the same request ID for uncertain network outcomes. Retrying is
    // idempotent on the server and does not use a second local quota slot.
    if (error instanceof UploadError && error.definiteRejection)
      await releaseBrowserSlot(requestId);
    throw error;
  }
}
