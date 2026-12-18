import { DATA_PATH, readFile, requireAdmin, writeFile } from "../../../lib/adminServer";

export const config = { api: { bodyParser: { sizeLimit: "1mb" } } };

// GET: current profile.json from GitHub.  PUT: commit an edited profile.json.
export default requireAdmin(async (req, res) => {
  if (req.method === "GET") {
    const file = await readFile(DATA_PATH);
    if (!file) return res.status(404).json({ error: `${DATA_PATH} was not found in the repository.` });
    const data = JSON.parse(Buffer.from(file.content, "base64").toString("utf8"));
    return res.status(200).json({ data, sha: file.sha });
  }

  if (req.method === "PUT") {
    const { data, sha } = req.body || {};
    if (!data || typeof data !== "object" || Array.isArray(data) || !data.person) {
      return res.status(400).json({ error: "The content is not valid: it needs at least a person section." });
    }
    const text = JSON.stringify(data, null, 2) + "\n";
    const result = await writeFile(DATA_PATH, Buffer.from(text, "utf8").toString("base64"), "Update portfolio content from admin", sha);
    return res.status(200).json({ sha: result.content.sha });
  }

  res.setHeader("Allow", "GET, PUT");
  return res.status(405).json({ error: "Method not allowed." });
});
