import { createClient } from "npm:@supabase/supabase-js@2.109.0";
import {
  handleUpload,
  RequestError,
  type Grant,
  type UploadServices,
} from "./handler.ts";

const environmentKeys = (name: string): string[] => {
  try {
    return Object.values(JSON.parse(Deno.env.get(name) || "{}")).filter(
      (v): v is string => typeof v === "string" && !!v,
    );
  } catch {
    return [];
  }
};
const url = Deno.env.get("SUPABASE_URL") || "";
const publicKeys = [
  Deno.env.get("SUPABASE_ANON_KEY") || "",
  ...environmentKeys("SUPABASE_PUBLISHABLE_KEYS"),
].filter(Boolean);
// Supabase injects these into the function at runtime. Never copy this value
// into a VITE_ variable, response, console log, or frontend module.
const privateKey =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ||
  environmentKeys("SUPABASE_SECRET_KEYS")[0] ||
  "";
const options = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
};
const admin = url && privateKey ? createClient(url, privateKey, options) : null;
const visitor =
  url && publicKeys.length ? createClient(url, publicKeys[0], options) : null;

Deno.serve(async (request) => {
  if (!admin || !visitor)
    return Response.json(
      { error: "The upload service is not configured." },
      { status: 503, headers: { "Access-Control-Allow-Origin": "*" } },
    );
  const services: UploadServices = {
    publicKeys,
    origins: (Deno.env.get("BCA_ALLOWED_ORIGINS") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    async reserve(m, ip, size) {
      const { data, error } = await admin.rpc("reserve_note_upload", {
        p_ip: ip,
        p_request_id: m.requestId,
        p_semester: m.semester,
        p_course: m.courseCode,
        p_title: m.title,
        p_name: m.name,
        p_extension: m.extension,
        p_size: size,
        p_expected_approval: m.expectedApproval,
      });
      if (error) {
        if (error.code === "P0001")
          throw new RequestError(
            error.message.startsWith("Hourly limit")
              ? 429
              : error.message.includes("mismatch") ||
                  error.message.includes("already being processed")
                ? 409
                : 400,
            error.message,
          );
        throw error;
      }
      return data as Grant;
    },
    async store(path, bytes, mime) {
      const { error } = await admin.storage
        .from("study-notes")
        .upload(path, bytes, {
          contentType: mime,
          upsert: false,
          cacheControl: "60",
        });
      if (error) throw error;
    },
    async insert(row) {
      const { error } = await visitor.from("notes").insert(row);
      if (error) throw error;
    },
    async undo(g) {
      // A lost HTTP response can follow a committed insert. Never delete a
      // file that may already have a real note, or when the check itself fails.
      const { data, error } = await admin
        .from("notes")
        .select("id")
        .eq("id", g.id)
        .maybeSingle();
      if (error) throw error;
      if (data) return;
      if (g.path) {
        const { error: removeError } = await admin.storage
          .from("study-notes")
          .remove([g.path]);
        if (removeError) throw removeError;
      }
      const { error: releaseError } = await admin.rpc("release_note_upload", {
        p_id: g.id,
      });
      if (releaseError) throw releaseError;
    },
  };
  return handleUpload(request, services);
});
