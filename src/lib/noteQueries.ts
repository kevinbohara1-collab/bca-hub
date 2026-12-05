import { supabase, type SharedNote } from "./supabase";
import type { CommunityCourse } from "../data/communityCourses";

export async function subjectCounts(
  search: string,
  signal: AbortSignal,
): Promise<Record<string, number>> {
  if (!supabase) return {};
  const { data, error } = await supabase
    .rpc("note_subject_counts", { search_text: search })
    .abortSignal(signal);
  if (error)
    throw new Error(
      "Shared notes could not be loaded. Check your connection or try again in a moment.",
    );
  return Object.fromEntries(
    (
      (data as { course_code: string; file_count: number | string }[]) || []
    ).map((r) => [r.course_code, Number(r.file_count)]),
  );
}
export async function subjectPage(
  course: CommunityCourse,
  search: string,
  cursor: SharedNote | null,
  signal: AbortSignal,
) {
  if (!supabase) return { notes: [], more: false };
  const { data, error } = await supabase
    .rpc("note_subject_page", {
      p_course: course.code,
      p_semester: course.semester,
      search_text: search,
      before_time: cursor?.created_at || null,
      before_id: cursor?.id || null,
    })
    .abortSignal(signal);
  if (error)
    throw new Error(
      "This subject's notes could not be loaded. Please try again.",
    );
  const safe = (data || ([] as SharedNote[])).filter(
    (n: SharedNote) =>
      n.status === "published" &&
      n.report_count < 3 &&
      n.course_code === course.code &&
      n.semester === course.semester,
  ) as SharedNote[];
  return { notes: safe.slice(0, 12), more: safe.length > 12 };
}
export async function subjectPhotos(
  course: CommunityCourse,
  signal: AbortSignal,
): Promise<SharedNote[]> {
  if (!supabase) return [];
  const photos: SharedNote[] = [];
  // Fetch metadata only. The image bytes remain lazy, including the filmstrip.
  for (let start = 0; ; start += 100) {
    const { data, error } = await supabase
      .from("notes")
      .select(
        "id,created_at,semester,course_code,title,uploader_name,file_path,file_type,file_size,status,report_count",
      )
      .eq("course_code", course.code)
      .eq("semester", course.semester)
      .eq("file_type", "image")
      .eq("status", "published")
      .lt("report_count", 3)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(start, start + 99)
      .abortSignal(signal);
    if (error)
      throw new Error(
        "The photo gallery could not be loaded. Try opening the photo again.",
      );
    const batch = (data || []) as SharedNote[];
    photos.push(
      ...batch.filter((n) => n.status === "published" && n.report_count < 3),
    );
    if (batch.length < 100) break;
  }
  return [...new Map(photos.map((n) => [n.id, n])).values()];
}
