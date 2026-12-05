// The server independently enforces public.note_settings.require_approval.
// Change the dashboard setting and this build setting together.
export const REQUIRE_APPROVAL =
  import.meta.env.VITE_REQUIRE_APPROVAL !== "false";
export const BUCKET = "study-notes";
export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || "")
  .trim()
  .replace(/\/+$/, "");
export const SUPABASE_ANON_KEY = (
  import.meta.env.VITE_SUPABASE_ANON_KEY || ""
).trim();

function isPublicConfiguration(): boolean {
  if (
    !SUPABASE_URL ||
    !SUPABASE_ANON_KEY ||
    SUPABASE_ANON_KEY.startsWith("sb_secret_")
  )
    return false;
  try {
    const url = new URL(SUPABASE_URL);
    if (
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      url.pathname !== "/"
    )
      return false;
    if (
      url.protocol !== "https:" &&
      !(
        url.protocol === "http:" &&
        ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
      )
    )
      return false;
    if (SUPABASE_ANON_KEY.startsWith("sb_publishable_")) return true;
    const parts = SUPABASE_ANON_KEY.split(".");
    return (
      parts.length === 3 &&
      JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/"))).role ===
        "anon"
    );
  } catch {
    return false;
  }
}
export const uploadsConfigured = isPublicConfiguration();
