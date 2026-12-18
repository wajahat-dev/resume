import { DATA_PATH, readFile, requireAdmin, writeFile } from "../../../lib/adminServer";

// Vercel accepts request bodies up to about 4.5 MB; base64 adds a third,
// so files up to about 3 MB fit.
export const config = { api: { bodyParser: { sizeLimit: "4.4mb" } } };

const PHOTO_TYPES = { jpg: true, jpeg: true, png: true, webp: true };
// Image uploads and the file-name prefix each one gets under /images.
const IMAGE_KINDS = { photo: "", background: "banner-", share: "share-" };

// POST { kind: "cv" | "photo" | "background" | "share", name, content (base64) }
export default requireAdmin(async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const { kind, name, content } = req.body || {};
  if (!content || typeof content !== "string") return res.status(400).json({ error: "No file was sent." });
  const bytes = Buffer.from(content, "base64");

  let publicPath;
  if (kind === "cv") {
    if (bytes.slice(0, 5).toString("latin1") !== "%PDF-") return res.status(400).json({ error: "The CV must be a PDF file." });
    // Overwrite the file the site already links to.
    const file = await readFile(DATA_PATH);
    const current = file && JSON.parse(Buffer.from(file.content, "base64").toString("utf8")).person.cv;
    publicPath = typeof current === "string" && /^\/pdf\/[^/]+\.pdf$/i.test(current) ? current : "/pdf/CV.pdf";
  } else if (Object.prototype.hasOwnProperty.call(IMAGE_KINDS, kind)) {
    const clean = String(name || "")
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/^[-.]+/, "");
    const ext = clean.split(".").pop();
    if (!clean || !PHOTO_TYPES[ext]) return res.status(400).json({ error: "The image must be a JPG, PNG or WebP file." });
    const prefix = IMAGE_KINDS[kind];
    publicPath = `/images/${clean.startsWith(prefix) ? clean : prefix + clean}`;
  } else {
    return res.status(400).json({ error: "Unknown upload type." });
  }

  const repoPath = `public${publicPath}`;
  const existing = await readFile(repoPath);
  await writeFile(repoPath, bytes.toString("base64"), `Upload ${kind} from admin`, existing && existing.sha);
  return res.status(200).json({ path: publicPath });
});
