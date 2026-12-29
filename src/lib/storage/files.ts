// Upload rules. Checked on the server; the browser check is only a convenience.

export const MAX_FILES = 5;
export const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB each
// Vercel limits a function request body to 4.5 MB, so the total is capped too.
// Larger files need direct-to-storage (presigned) uploads: see README.
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024;

type Kind = { ext: string[]; contentType: string; check: (b: Uint8Array) => boolean };

const startsWith = (b: Uint8Array, sig: number[]) => sig.every((v, i) => b[i] === v);
const isZip = (b: Uint8Array) => startsWith(b, [0x50, 0x4b, 0x03, 0x04]);
const isText = (b: Uint8Array) => !b.subarray(0, 8192).includes(0);

const KINDS: Kind[] = [
  { ext: ["pdf"], contentType: "application/pdf", check: (b) => startsWith(b, [0x25, 0x50, 0x44, 0x46]) },
  { ext: ["png"], contentType: "image/png", check: (b) => startsWith(b, [0x89, 0x50, 0x4e, 0x47]) },
  { ext: ["jpg", "jpeg"], contentType: "image/jpeg", check: (b) => startsWith(b, [0xff, 0xd8, 0xff]) },
  {
    ext: ["docx"],
    contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    check: isZip,
  },
  {
    ext: ["xlsx"],
    contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    check: isZip,
  },
  { ext: ["csv"], contentType: "text/csv", check: isText },
  { ext: ["kml"], contentType: "application/vnd.google-earth.kml+xml", check: isText },
];

export const ACCEPTED_EXTENSIONS = KINDS.flatMap((k) => k.ext.map((e) => `.${e}`));
export const ACCEPT_ATTRIBUTE = ACCEPTED_EXTENSIONS.join(",");

export type CheckedFile = { name: string; contentType: string; bytes: Uint8Array };

/** Validate by extension AND file signature (magic bytes), never by the browser's MIME type. */
export function checkFiles(
  files: { name: string; bytes: Uint8Array }[],
): { ok: true; files: CheckedFile[] } | { ok: false; error: string } {
  if (files.length > MAX_FILES) return { ok: false, error: `Attach up to ${MAX_FILES} files.` };
  const total = files.reduce((n, f) => n + f.bytes.byteLength, 0);
  if (total > MAX_TOTAL_BYTES) return { ok: false, error: "Attachments must total 4 MB or less." };
  const checked: CheckedFile[] = [];
  for (const f of files) {
    if (f.bytes.byteLength === 0) return { ok: false, error: `${f.name} is empty.` };
    if (f.bytes.byteLength > MAX_FILE_BYTES) return { ok: false, error: `${f.name} is larger than 4 MB.` };
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
    const kind = KINDS.find((k) => k.ext.includes(ext));
    if (!kind) return { ok: false, error: `${f.name}: file type not allowed.` };
    if (!kind.check(f.bytes)) return { ok: false, error: `${f.name} does not look like a valid .${ext} file.` };
    checked.push({ name: safeName(f.name), contentType: kind.contentType, bytes: f.bytes });
  }
  return { ok: true, files: checked };
}

export function safeName(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "file";
  return base.replace(/[^\w.\- ]+/g, "_").slice(0, 150) || "file";
}
