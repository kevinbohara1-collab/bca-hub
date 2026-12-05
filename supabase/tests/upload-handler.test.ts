import {
  handleUpload,
  type UploadServices,
  type Grant,
} from "../functions/upload-note/handler.ts";
import { MAX_BYTES, validateBytes } from "../functions/_shared/file-rules.ts";
const testKey = "public-test-fixture";
const bytes = new TextEncoder().encode(
  "%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF\n",
);
const base = () => ({
  requestId: crypto.randomUUID(),
  semester: 1,
  courseCode: "BCAC114",
  title: "Class notes",
  name: null,
  extension: "pdf",
  mime: "application/pdf",
  batchSize: 1,
  consent: true,
  website: "",
  expectedApproval: true,
});
function assert(condition: unknown, message: string) {
  if (!condition) throw new Error(message);
}
function fixtures() {
  const id = crypto.randomUUID(),
    calls: string[] = [];
  const grant: Grant = {
    id,
    path: id + ".pdf",
    status: "pending",
    already_saved: false,
  };
  const services: UploadServices = {
    publicKeys: [testKey],
    origins: [],
    reserve: async () => {
      calls.push("reserve");
      return grant;
    },
    store: async () => {
      calls.push("store");
    },
    insert: async (row) => {
      assert(row.file_path === grant.path, "wrong path");
      assert(row.status === "pending", "untrusted status");
      calls.push("insert");
    },
    undo: async () => {
      calls.push("cleanup");
    },
  };
  return { services, calls };
}
function request(
  meta: object,
  body: Uint8Array = bytes,
  key = testKey,
  extra: Record<string, string> = {},
) {
  return new Request("http://localhost/upload-note", {
    method: "POST",
    headers: {
      apikey: key,
      "x-bca-meta": encodeURIComponent(JSON.stringify(meta)),
      ...extra,
    },
    body: new Uint8Array(body),
  });
}
Deno.test(
  "verified PDF is stored with a reserved UUID path before note insertion",
  async () => {
    const { services, calls } = fixtures();
    const res = await handleUpload(request(base()), services);
    assert(res.status === 201, "expected 201");
    assert(calls.join(",") === "reserve,store,insert", "incorrect order");
    assert((await res.json()).status === "pending", "wrong status");
  },
);
Deno.test(
  "renamed executable, unsupported type, too many files, honeypot and missing permission are rejected before persistence",
  async () => {
    for (const [fields, body] of [
      [{}, new TextEncoder().encode("MZnot a PDF")],
      [{ extension: "exe" }, bytes],
      [{ extension: "heic" }, bytes],
      [{ batchSize: 6 }, bytes],
      [{ website: "bot" }, bytes],
      [{ consent: false }, bytes],
      [{ title: "x".repeat(101) }, bytes],
      [{ name: "x".repeat(41) }, bytes],
    ] as [object, Uint8Array][]) {
      const { services, calls } = fixtures();
      const r = await handleUpload(
        request({ ...base(), ...fields }, body),
        services,
      );
      assert(r.status === 400, "expected validation rejection");
      assert(!calls.length, "invalid file persisted");
    }
  },
);
Deno.test(
  "actual oversize body rejected without trusting Content-Length",
  async () => {
    const { services, calls } = fixtures();
    const r = await handleUpload(
      request(base(), new Uint8Array(MAX_BYTES + 1)),
      services,
    );
    assert(r.status === 413, "oversize accepted");
    assert(!calls.length, "quota/storage contacted");
  },
);
Deno.test("public API key and optional origin allowlist enforced", async () => {
  const { services } = fixtures();
  assert(
    (await handleUpload(request(base(), bytes, "wrong"), services)).status ===
      401,
    "wrong key",
  );
  services.origins = ["https://example.org"];
  assert(
    (
      await handleUpload(
        request(base(), bytes, testKey, { origin: "https://other.example" }),
        services,
      )
    ).status === 403,
    "wrong origin",
  );
});
Deno.test(
  "failed metadata insertion initiates cleanup without exposing internal error",
  async () => {
    const { services, calls } = fixtures();
    services.insert = async () => {
      throw new Error("internal database detail");
    };
    const r = await handleUpload(request(base()), services);
    assert(r.status === 503, "expected failure");
    assert(calls.includes("cleanup"), "cleanup not invoked");
    assert(
      !(await r.text()).includes("internal database detail"),
      "details leaked",
    );
  },
);
Deno.test("idempotent retry does not write a second file", async () => {
  const { services, calls } = fixtures();
  services.reserve = async () => ({
    id: crypto.randomUUID(),
    status: "published",
    already_saved: true,
  });
  const r = await handleUpload(request(base()), services);
  assert(r.ok && !calls.includes("store"), "duplicate upload");
});
Deno.test(
  "valid image signatures distinguish PNG/JPEG/WebP and MIME mismatch",
  () => {
    const jpg = Uint8Array.from([255, 216, 255, 224, 0, 16, 0, 255, 217]);
    assert(
      validateBytes("jpeg", "image/jpeg", jpg.length, jpg, jpg).type ===
        "image",
      "jpeg",
    );
    const png = new Uint8Array(48);
    png.set([137, 80, 78, 71, 13, 10, 26, 10]);
    png.set(new TextEncoder().encode("IHDR"), 12);
    png.set(new TextEncoder().encode("IEND"), 40);
    assert(
      validateBytes("png", "image/png", 48, png, png).type === "image",
      "png",
    );
    const webp = new Uint8Array(32);
    webp.set(new TextEncoder().encode("RIFF"));
    new DataView(webp.buffer).setUint32(4, 24, true);
    webp.set(new TextEncoder().encode("WEBPVP8L"), 8);
    assert(
      validateBytes("webp", "image/webp", 32, webp, webp).type === "image",
      "webp",
    );
    let rejected = false;
    try {
      validateBytes("jpg", "application/pdf", jpg.length, jpg, jpg);
    } catch {
      rejected = true;
    }
    assert(rejected, "MIME mismatch accepted");
  },
);
