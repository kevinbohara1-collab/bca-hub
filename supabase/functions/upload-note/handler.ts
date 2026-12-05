import { MAX_BYTES, MAX_FILES, validateBytes } from "../_shared/file-rules.ts";

export interface UploadMeta {
  requestId: string;
  semester: number;
  courseCode: string;
  title: string;
  name: string | null;
  extension: string;
  mime: string;
  batchSize: number;
  consent: boolean;
  website: string;
  expectedApproval: boolean;
}
export interface Grant {
  id: string;
  path?: string;
  status: "pending" | "published";
  already_saved: boolean;
}
export interface UploadServices {
  publicKeys: string[];
  origins: string[];
  reserve: (meta: UploadMeta, ip: string, size: number) => Promise<Grant>;
  store: (path: string, bytes: Uint8Array, mime: string) => Promise<void>;
  insert: (row: Record<string, unknown>) => Promise<void>;
  undo: (grant: Grant) => Promise<void>;
}
export class RequestError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
  }
}
const invalid = (message: string): never => {
  throw new RequestError(400, message);
};
const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

async function limitedBody(request: Request): Promise<Uint8Array> {
  if (Number(request.headers.get("content-length") || 0) > MAX_BYTES)
    throw new RequestError(413, "Each file must be 10 MB or smaller.");
  const reader = request.body?.getReader();
  if (!reader) return invalid("Choose a nonempty file.");
  let length = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.length;
      if (length > MAX_BYTES) {
        await reader.cancel();
        throw new RequestError(413, "Each file must be 10 MB or smaller.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const part of chunks) {
    bytes.set(part, offset);
    offset += part.length;
  }
  return bytes;
}
function metadata(request: Request): UploadMeta {
  const raw = request.headers.get("x-bca-meta") || "";
  if (raw.length > 8192) return invalid("Upload details are too long.");
  let value: Record<string, unknown>;
  try {
    value = JSON.parse(decodeURIComponent(raw));
  } catch {
    return invalid("Missing or invalid upload details.");
  }
  if (!value || typeof value !== "object" || Array.isArray(value))
    return invalid("Invalid upload details.");
  if (value.website !== "" || value.consent !== true)
    return invalid(
      "Confirm ownership and the privacy agreement before uploading.",
    );
  if (
    !Number.isInteger(value.batchSize) ||
    Number(value.batchSize) < 1 ||
    Number(value.batchSize) > MAX_FILES
  )
    return invalid("Choose at most 5 files per upload.");
  if (
    !Number.isInteger(value.semester) ||
    Number(value.semester) < 1 ||
    Number(value.semester) > 8 ||
    typeof value.courseCode !== "string" ||
    value.courseCode.length > 20
  )
    return invalid("Choose a valid semester and subject.");
  if (
    typeof value.title !== "string" ||
    !value.title.trim() ||
    Array.from(value.title.trim()).length > 100 ||
    /[\x00-\x1f\x7f]/.test(value.title)
  )
    return invalid("Enter a title between 1 and 100 characters.");
  if (
    value.name != null &&
    (typeof value.name !== "string" ||
      Array.from(value.name.trim()).length > 40 ||
      /[\x00-\x1f\x7f]/.test(value.name))
  )
    return invalid("Your name must be 40 characters or fewer.");
  if (
    typeof value.extension !== "string" ||
    typeof value.mime !== "string" ||
    typeof value.expectedApproval !== "boolean" ||
    typeof value.requestId !== "string" ||
    !uuid.test(value.requestId)
  )
    return invalid("Invalid file details. Choose the file again.");
  return {
    ...value,
    title: value.title.trim(),
    name: typeof value.name === "string" ? value.name.trim() || null : null,
    extension: value.extension.toLowerCase(),
  } as unknown as UploadMeta;
}

export async function handleUpload(
  request: Request,
  services: UploadServices,
): Promise<Response> {
  const origin = request.headers.get("origin") || "";
  const allowed =
    !origin || !services.origins.length || services.origins.includes(origin);
  const cors = {
    "Access-Control-Allow-Origin": allowed ? origin || "*" : "null",
    "Access-Control-Allow-Headers":
      "apikey, authorization, content-type, x-bca-meta, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  const json = (body: unknown, status = 200) =>
    Response.json(body, { status, headers: cors });
  if (!allowed)
    return json({ error: "This site is not an allowed upload origin." }, 403);
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers: cors });
  if (request.method !== "POST")
    return json({ error: "Use POST for an upload." }, 405);
  if (!services.publicKeys.includes(request.headers.get("apikey") || ""))
    return json(
      { error: "The public project key is not configured correctly." },
      401,
    );
  let grant: Grant | undefined;
  try {
    const meta = metadata(request);
    const bytes = await limitedBody(request);
    let format;
    try {
      format = validateBytes(
        meta.extension,
        meta.mime,
        bytes.byteLength,
        bytes.subarray(0, 32),
        bytes.subarray(Math.max(0, bytes.length - 2048)),
      );
    } catch (e) {
      return invalid(e instanceof Error ? e.message : "Unsupported file.");
    }
    // Only use the platform-overwritten header. No user-supplied browser ID is
    // accepted as the server rate-limit identity; absent identity shares a quota.
    grant = await services.reserve(
      meta,
      request.headers.get("cf-connecting-ip") || "",
      bytes.byteLength,
    );
    if (grant.already_saved)
      return json({ id: grant.id, status: grant.status, alreadySaved: true });
    if (!grant.path || grant.path !== `${grant.id}.${format.extension}`)
      throw new Error("Invalid server reservation");
    await services.store(grant.path, bytes, format.mime);
    // This write runs with the anon key, so the same RLS check applies even
    // though the byte validator itself runs on trusted infrastructure.
    await services.insert({
      id: grant.id,
      semester: meta.semester,
      course_code: meta.courseCode,
      title: meta.title,
      uploader_name: meta.name,
      file_path: grant.path,
      file_type: format.type,
      file_size: bytes.byteLength,
      status: grant.status,
    });
    return json({ id: grant.id, status: grant.status }, 201);
  } catch (error) {
    if (grant && !grant.already_saved)
      try {
        await services.undo(grant);
      } catch {
        console.error(
          "Upload cleanup needs administrator attention:",
          grant.id,
        );
      }
    if (error instanceof RequestError)
      return json({ error: error.message }, error.statusCode);
    console.error("Upload failed", grant?.id || "before reservation");
    return json(
      {
        error:
          "The file could not be saved. Please retry; completed files will not be duplicated.",
      },
      503,
    );
  }
}
