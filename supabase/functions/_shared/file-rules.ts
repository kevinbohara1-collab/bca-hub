export const MAX_BYTES = 10 * 1024 * 1024;
export const MAX_FILES = 5;
export const HOUR_MS = 3600000;
export const MIME = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
} as const;
export type Extension = keyof typeof MIME;
export const extensionOf = (name: string) =>
  name.includes(".") ? name.split(".").pop()!.toLowerCase() : "";
const ascii = (b: Uint8Array, start: number, count: number) =>
  String.fromCharCode(...b.slice(start, start + count));
const begins = (b: Uint8Array, magic: number[]) =>
  magic.every((v, i) => b[i] === v);

// Deliberately shared by the browser and the trusted Edge Function.
// Signatures identify supported formats; this is not a malware scanner.
export function validateBytes(
  extension: string,
  declaredMime: string,
  size: number,
  head: Uint8Array,
  tail: Uint8Array,
) {
  const ext = extension.toLowerCase();
  if (["heic", "heif"].includes(ext) || /image\/hei[cf]/i.test(declaredMime))
    throw new Error(
      "HEIC/HEIF is not supported. Export your photo as JPG, then choose it again.",
    );
  if (!Object.prototype.hasOwnProperty.call(MIME, ext))
    throw new Error("Choose a PDF, JPG, JPEG, PNG, or WebP file.");
  if (!Number.isSafeInteger(size) || size < 1)
    throw new Error("Empty files cannot be uploaded.");
  if (size > MAX_BYTES) throw new Error("Each file must be 10 MB or smaller.");
  const mime = MIME[ext as Extension];
  let detected = "";
  if (
    /^%PDF-(?:1\.[0-7]|2\.0)/.test(ascii(head, 0, 9)) &&
    new TextDecoder().decode(tail).includes("%%EOF")
  )
    detected = MIME.pdf;
  else if (
    begins(head, [0xff, 0xd8, 0xff]) &&
    tail[tail.length - 2] === 0xff &&
    tail[tail.length - 1] === 0xd9
  )
    detected = MIME.jpg;
  else if (
    begins(head, [137, 80, 78, 71, 13, 10, 26, 10]) &&
    ascii(head, 12, 4) === "IHDR" &&
    ascii(tail, tail.length - 8, 4) === "IEND"
  )
    detected = MIME.png;
  else if (
    head.length >= 16 &&
    ascii(head, 0, 4) === "RIFF" &&
    ascii(head, 8, 4) === "WEBP" &&
    ["VP8 ", "VP8L", "VP8X"].includes(ascii(head, 12, 4)) &&
    new DataView(head.buffer, head.byteOffset, head.byteLength).getUint32(
      4,
      true,
    ) +
      8 ===
      size
  )
    detected = MIME.webp;
  if (detected !== mime)
    throw new Error(
      "The file contents do not match its extension, or the file is damaged. Export a genuine PDF or photo.",
    );
  if (
    declaredMime &&
    declaredMime !== "application/octet-stream" &&
    declaredMime.toLowerCase().replace("image/jpg", "image/jpeg") !== mime
  )
    throw new Error("The declared file type does not match the file contents.");
  return {
    extension: ext as Extension,
    mime,
    type: (ext === "pdf" ? "pdf" : "image") as "pdf" | "image",
  };
}
