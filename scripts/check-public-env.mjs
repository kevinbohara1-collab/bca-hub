import { loadEnv } from "vite";

// Catch a common deployment mistake before Vite embeds a privileged key.
// Never include the offending value in the error or build logs.
const env = {
  ...loadEnv(process.argv[2] || "production", process.cwd(), "VITE_"),
  ...process.env,
};
for (const [name, raw] of Object.entries(env)) {
  if (!name.startsWith("VITE_") || !raw) continue;
  const value = raw.trim();
  let role;
  try {
    role = JSON.parse(
      Buffer.from(value.split(".")[1] || "", "base64url").toString("utf8"),
    ).role;
  } catch {
    /* Not a JWT. */
  }
  if (
    value.startsWith("sb_secret_") ||
    value.startsWith("sbp_") ||
    role === "service_role" ||
    /(?:SERVICE_ROLE|SECRET_KEY|DB_PASSWORD|ACCESS_TOKEN)/.test(name)
  ) {
    throw new Error(
      `Refusing to expose privileged credentials in ${name}. Use a public publishable/anon key, remove the secret, and rotate it if it was previously deployed.`,
    );
  }
}
