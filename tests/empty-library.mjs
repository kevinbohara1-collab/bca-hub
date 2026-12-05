import assert from "node:assert/strict";
import { createServer } from "vite";
import { chromium, firefox } from "playwright";

// This test never contacts an owner's configured project.
const server = await createServer({
  server: { host: "127.0.0.1", port: 0 },
  logLevel: "silent",
  define: {
    "import.meta.env.VITE_SUPABASE_URL": '""',
    "import.meta.env.VITE_SUPABASE_ANON_KEY": '""',
  },
});
await server.listen();
try {
  for (const engine of [chromium, firefox]) {
    const browser = await engine.launch({
      headless: true,
      args: engine === chromium ? ["--no-sandbox"] : [],
    });
    try {
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        reducedMotion: "reduce",
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(server.resolvedUrls.local[0] + "#/notes", {
        waitUntil: "networkidle",
      });
      await page.locator(".community-course").first().waitFor();
      assert.equal(await page.locator(".community-course").count(), 42);
      const upload = page.getByRole("button", {
        name: "Upload notes",
        exact: true,
      });
      assert.ok(await upload.isDisabled());
      assert.equal(
        await upload.getAttribute("title"),
        "Uploads are not set up yet",
      );
      for (const [semester, count] of [
        [1, 5],
        [2, 5],
        [3, 5],
        [4, 5],
        [5, 6],
        [6, 6],
        [7, 6],
        [8, 4],
      ]) {
        await page
          .getByRole("button", { name: `Semester ${semester}`, exact: true })
          .click();
        await page.waitForFunction(
          (n) => document.querySelectorAll(".community-course").length === n,
          count,
        );
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth),
          390,
        );
      }
      await page.getByRole("button", { name: "All", exact: true }).click();
      await page
        .getByRole("textbox", { name: "Search notes by title or subject" })
        .fill("BCAC114");
      await page.waitForFunction(
        () => document.querySelectorAll(".community-course").length === 1,
      );
      assert.match(
        await page.locator(".community-course").innerText(),
        /Python Programming/,
      );
      assert.deepEqual(errors, []);
      console.log(
        `PASS ${engine.name()}: eight semesters, all subjects, search, no-config controls, 390px layout.`,
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server.close();
}
