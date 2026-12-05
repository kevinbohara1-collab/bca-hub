import { createClient } from "@supabase/supabase-js";
import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  uploadsConfigured,
  BUCKET,
} from "../config";

export const supabase = uploadsConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    })
  : null;
export interface SharedNote {
  id: string;
  created_at: string;
  semester: number;
  course_code: string;
  title: string;
  uploader_name: string | null;
  file_path: string;
  file_type: "pdf" | "image";
  file_size: number;
  status: "pending" | "published" | "rejected";
  report_count: number;
}
export const objectUrl = (note: SharedNote, download = false) =>
  supabase?.storage
    .from(BUCKET)
    .getPublicUrl(note.file_path, download ? { download: true } : undefined)
    .data.publicUrl || "";
export const REPORT_REASONS = {
  wrong_subject: "Wrong subject",
  inappropriate: "Inappropriate",
  copyright: "Copyright",
  other: "Other",
} as const;
export type ReportReason = keyof typeof REPORT_REASONS;
export async function reportNote(
  id: string,
  reason: ReportReason,
): Promise<string> {
  if (!supabase) throw new Error("Reporting is not set up yet.");
  const { data, error } = await supabase.rpc("report_note", { id, reason });
  if (error) throw new Error(error.message);
  return String(data);
}
