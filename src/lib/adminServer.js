// Server-only helpers for /api/admin/*. Never import this from a page component.
//
// Settings (Vercel → Project → Settings → Environment Variables):
//   ADMIN_USERNAME   login name for /admin
//   ADMIN_PASSWORD   login password for /admin
//   GITHUB_TOKEN     fine-grained token with Contents: Read and write on the repo
//   GITHUB_REPO      optional, "owner/name" (default wajahat-dev/resume)
//   GITHUB_BRANCH    optional (default master)
import crypto from "crypto";

const COOKIE = "admin_session";
const SESSION_HOURS = 12;

export const DATA_PATH = "src/data/profile.json";

function env(name, fallback) {
  const value = process.env[name];
  return value && value.trim() ? value.trim() : fallback;
}

export function config() {
  const [owner, repo] = env("GITHUB_REPO", "wajahat-dev/resume").split("/");
  return {
    username: env("ADMIN_USERNAME"),
    password: env("ADMIN_PASSWORD"),
    token: env("GITHUB_TOKEN"),
    owner,
    repo,
    branch: env("GITHUB_BRANCH", "master"),
    api: env("GITHUB_API_URL", "https://api.github.com"),
  };
}

export function missingSettings() {
  const cfg = config();
  return ["username", "password", "token"]
    .filter((k) => !cfg[k])
    .map((k) => ({ username: "ADMIN_USERNAME", password: "ADMIN_PASSWORD", token: "GITHUB_TOKEN" }[k]));
}

// Sessions are signed with a key derived from the password and token,
// so changing either one signs everybody out.
function signingKey() {
  const cfg = config();
  return crypto.createHash("sha256").update(`${cfg.password}\u0000${cfg.token}\u0000portfolio-admin`).digest();
}

function sign(payload) {
  return crypto.createHmac("sha256", signingKey()).update(payload).digest("base64url");
}

function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function checkCredentials(username, password) {
  const cfg = config();
  if (!cfg.username || !cfg.password) return false;
  // Evaluate both so timing does not reveal which one was wrong.
  const userOk = safeEqual(username || "", cfg.username);
  const passOk = safeEqual(password || "", cfg.password);
  return userOk && passOk;
}

function cookieFlags(req) {
  const secure = process.env.NODE_ENV === "production" || req.headers["x-forwarded-proto"] === "https";
  return `Path=/; HttpOnly; SameSite=Strict${secure ? "; Secure" : ""}`;
}

export function startSession(req, res) {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + SESSION_HOURS * 3600 * 1000 })).toString("base64url");
  const value = `${payload}.${sign(payload)}`;
  res.setHeader("Set-Cookie", `${COOKIE}=${value}; Max-Age=${SESSION_HOURS * 3600}; ${cookieFlags(req)}`);
}

export function endSession(req, res) {
  res.setHeader("Set-Cookie", `${COOKIE}=; Max-Age=0; ${cookieFlags(req)}`);
}

function readCookie(req) {
  const header = req.headers.cookie || "";
  const match = header.split(/;\s*/).find((part) => part.startsWith(`${COOKIE}=`));
  return match ? match.slice(COOKIE.length + 1) : "";
}

export function hasSession(req) {
  if (missingSettings().length) return false;
  const [payload, signature] = readCookie(req).split(".");
  if (!payload || !signature || !safeEqual(signature, sign(payload))) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof exp === "number" && exp > Date.now();
  } catch (e) {
    return false;
  }
}

// Blocks cross-site form posts: state-changing calls must come from this site.
export function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch (e) {
    return false;
  }
}

// Wraps a handler: requires a valid session and, for writes, a same-origin request.
export function requireAdmin(handler) {
  return async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "GET" && !sameOrigin(req)) return res.status(403).json({ error: "Cross-site request refused." });
    if (!hasSession(req)) return res.status(401).json({ error: "Please log in." });
    try {
      await handler(req, res);
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message || "Something went wrong." });
    }
  };
}

// ---------- GitHub ----------

function encodePath(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

async function github(path, options = {}) {
  const cfg = config();
  const url = `${cfg.api}/repos/${cfg.owner}/${cfg.repo}/contents/${encodePath(path)}`;
  const res = await fetch(options.method ? url : `${url}?ref=${encodeURIComponent(cfg.branch)}`, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${cfg.token}`,
      "User-Agent": "portfolio-admin",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  if (res.status === 404 && !options.method) return null;
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const hint =
      res.status === 401
        ? "The GITHUB_TOKEN on the server is wrong or expired."
        : res.status === 403 || res.status === 404
        ? "GITHUB_TOKEN needs Contents: Read and write on the repository."
        : res.status === 409 || res.status === 422
        ? "The file changed on GitHub since you loaded it. Reload and try again."
        : `GitHub said: ${body.message || res.statusText}`;
    const error = new Error(hint);
    error.status = 502;
    throw error;
  }
  return body;
}

export async function readFile(path) {
  return github(path);
}

export async function writeFile(path, base64Content, message, sha) {
  const cfg = config();
  return github(path, {
    method: "PUT",
    body: JSON.stringify({ message, content: base64Content, branch: cfg.branch, ...(sha ? { sha } : {}) }),
  });
}
