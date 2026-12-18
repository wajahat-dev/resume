import { checkCredentials, endSession, hasSession, missingSettings, sameOrigin, startSession } from "../../../lib/adminServer";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// GET: am I logged in?  POST: log in.  DELETE: log out.
export default async function session(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const missing = missingSettings();

  if (req.method === "GET") {
    return res.status(200).json({ loggedIn: hasSession(req), missing });
  }

  if (!sameOrigin(req)) return res.status(403).json({ error: "Cross-site request refused." });

  if (req.method === "POST") {
    if (missing.length) {
      return res.status(503).json({ error: `Admin is not set up yet. Add ${missing.join(", ")} in Vercel settings.`, missing });
    }
    const { username, password } = req.body || {};
    if (!checkCredentials(username, password)) {
      await wait(800); // slows down password guessing
      return res.status(401).json({ error: "Wrong username or password." });
    }
    startSession(req, res);
    return res.status(200).json({ loggedIn: true });
  }

  if (req.method === "DELETE") {
    endSession(req, res);
    return res.status(200).json({ loggedIn: false });
  }

  res.setHeader("Allow", "GET, POST, DELETE");
  return res.status(405).json({ error: "Method not allowed." });
}
