// Content editor for the portfolio.
// Log in with the username and password set in Vercel. The server (/api/admin/*)
// reads src/data/profile.json from GitHub, and commits your edits back with its
// own GitHub token, which never reaches the browser. Vercel rebuilds on each commit.
import Head from "next/head";
import { useEffect, useState } from "react";

const TAB_LABELS = {
  site: "Page & SEO",
  person: "Profile",
  hero: "Banner",
  sections: "Section headings",
  jobs: "Experience",
  featuredProjects: "Featured projects",
  moreProjects: "More projects",
  skillGroups: "Skills",
  degrees: "Degrees",
  certifications: "Certifications",
  awards: "Awards",
  languages: "Languages",
};

// ---------- server helpers ----------

async function api(path, options = {}) {
  const res = await fetch(`/api/admin/${path}`, {
    credentials: "same-origin",
    ...options,
    headers: options.body ? { "Content-Type": "application/json" } : {},
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(body.error || `Request failed (${res.status}).`);
    error.status = res.status;
    throw error;
  }
  return body;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

// Where each uploaded image is stored in profile.json.
const IMAGE_FIELDS = {
  photo: ["person", "photo"],
  background: ["hero", "background"],
  share: ["site", "shareImage"],
};

const getIn = (obj, path) => path.reduce((o, k) => (o == null ? undefined : o[k]), obj);
const setIn = (obj, [key, ...rest], value) => ({ ...obj, [key]: rest.length ? setIn(obj[key] || {}, rest, value) : value });

// ---------- generic JSON editor ----------

function humanize(key) {
  return String(key)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase());
}

function blankLike(value) {
  if (Array.isArray(value)) return [];
  if (value && typeof value === "object") {
    const out = {};
    Object.keys(value).forEach((k) => (out[k] = blankLike(value[k])));
    return out;
  }
  if (typeof value === "number") return 0;
  if (typeof value === "boolean") return false;
  return "";
}

const LONG_KEYS = /description|intro|points|awards|text/i;

function StringField({ value, onChange, long, label }) {
  const useArea = long || value.length > 80 || value.includes("\n");
  return useArea ? (
    <textarea
      aria-label={label}
      value={value}
      rows={Math.min(8, Math.max(2, Math.ceil(value.length / 90)))}
      onChange={(e) => onChange(e.target.value)}
    />
  ) : (
    <input aria-label={label} type="text" value={value} onChange={(e) => onChange(e.target.value)} />
  );
}

function Editor({ value, onChange, path }) {
  const key = path[path.length - 1];
  const label = humanize(typeof key === "number" ? path[path.length - 2] : key);

  if (typeof value === "string") {
    return <StringField value={value} onChange={onChange} long={LONG_KEYS.test(path.join("."))} label={label} />;
  }
  if (typeof value === "number") {
    return <input aria-label={label} type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} />;
  }
  if (typeof value === "boolean") {
    return <input aria-label={label} type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />;
  }

  if (Array.isArray(value)) {
    const move = (from, to) => {
      if (to < 0 || to >= value.length) return;
      const next = value.slice();
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      onChange(next);
    };
    const isSimple = value.length === 0 || typeof value[0] !== "object";
    return (
      <div className="list">
        {value.map((item, i) => (
          <div className={isSimple ? "row row--simple" : "row"} key={i}>
            <div className="row__tools">
              <span className="row__num">{i + 1}</span>
              <button type="button" title="Move up" onClick={() => move(i, i - 1)} disabled={i === 0}>
                ↑
              </button>
              <button type="button" title="Move down" onClick={() => move(i, i + 1)} disabled={i === value.length - 1}>
                ↓
              </button>
              <button
                type="button"
                className="danger"
                title="Remove"
                onClick={() => {
                  if (isSimple || window.confirm("Remove this item?")) onChange(value.filter((_, j) => j !== i));
                }}
              >
                ✕
              </button>
            </div>
            <div className="row__body">
              <Editor
                value={item}
                path={[...path, i]}
                onChange={(v) => onChange(value.map((old, j) => (j === i ? v : old)))}
              />
            </div>
          </div>
        ))}
        <button type="button" className="add" onClick={() => onChange([...value, value.length ? blankLike(value[0]) : ""])}>
          + Add {label.toLowerCase().replace(/s$/, "")}
        </button>
      </div>
    );
  }

  if (value && typeof value === "object") {
    return (
      <div className="obj">
        {Object.keys(value).map((k) => (
          // A div, not a label: a label would forward clicks to the first button inside lists.
          <div className="field" key={k}>
            <span className="field__label">{humanize(k)}</span>
            <Editor value={value[k]} path={[...path, k]} onChange={(v) => onChange({ ...value, [k]: v })} />
          </div>
        ))}
      </div>
    );
  }
  return null;
}

// ---------- page ----------

export default function Admin() {
  const [login, setLogin] = useState({ username: "", password: "" });
  const [checking, setChecking] = useState(true);
  const [missing, setMissing] = useState([]);
  const [data, setData] = useState(null);
  const [sha, setSha] = useState(null);
  const [saved, setSaved] = useState("");
  const [tab, setTab] = useState("person");
  const [raw, setRaw] = useState("");
  const [status, setStatus] = useState({ tone: "", text: "" });
  const [busy, setBusy] = useState(false);

  const dirty = data && JSON.stringify(data) !== saved;

  useEffect(() => {
    const warn = (e) => {
      if (!dirty) return;
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const say = (tone, text) => setStatus({ tone, text });

  async function run(fn) {
    setBusy(true);
    try {
      await fn();
    } catch (err) {
      if (err.status === 401) {
        setData(null);
        say("error", "Your session ended. Please log in again.");
      } else {
        say("error", err.message);
      }
    } finally {
      setBusy(false);
    }
  }

  async function loadContent() {
    say("", "Loading content from GitHub…");
    const result = await api("content");
    setData(result.data);
    setSaved(JSON.stringify(result.data));
    setSha(result.sha);
    say("ok", "Content loaded.");
  }

  // On open: if already logged in, load straight away.
  useEffect(() => {
    api("session")
      .then((s) => {
        setMissing(s.missing || []);
        if (s.loggedIn) return run(loadContent);
      })
      .catch((err) => say("error", err.message))
      .then(() => setChecking(false));
  }, []);

  const logIn = (e) =>
    run(async () => {
      e.preventDefault();
      await api("session", { method: "POST", body: JSON.stringify(login) });
      setLogin({ username: "", password: "" });
      await loadContent();
    });

  const publish = () =>
    run(async () => {
      let toSave = data;
      if (tab === "__raw") toSave = JSON.parse(raw);
      say("", "Publishing to GitHub…");
      const result = await api("content", { method: "PUT", body: JSON.stringify({ data: toSave, sha }) });
      setSha(result.sha);
      setData(toSave);
      setSaved(JSON.stringify(toSave));
      say("ok", "Published. Vercel is rebuilding the site; changes go live in about 1–3 minutes.");
    });

  const uploadFile = (input, kind, label) =>
    run(async () => {
      const file = input.files[0];
      input.value = "";
      if (!file) return;
      if (file.size > 3 * 1024 * 1024) throw new Error("File is larger than 3 MB. Please compress it first.");
      say("", `Uploading ${label}…`);
      const result = await api("upload", {
        method: "POST",
        body: JSON.stringify({ kind, name: file.name, content: await fileToBase64(file) }),
      });
      const target = IMAGE_FIELDS[kind];
      if (target && getIn(data, target) !== result.path) {
        setData(setIn(data, target, result.path));
        say("ok", `${label} uploaded. Press "Publish changes" to show it on the site.`);
      } else {
        say("ok", `${label} uploaded. The site will serve it after Vercel rebuilds (about 1–3 minutes).`);
      }
    });

  const signOut = () =>
    run(async () => {
      if (dirty && !window.confirm("You have unpublished changes. Log out anyway?")) return;
      await api("session", { method: "DELETE" });
      setData(null);
      setSaved("");
      say("", "Logged out.");
    });

  const openRaw = () => {
    setRaw(JSON.stringify(data, null, 2));
    setTab("__raw");
  };

  const leaveRaw = (next) => {
    if (tab === "__raw") {
      try {
        setData(JSON.parse(raw));
      } catch (err) {
        say("error", `The JSON is not valid: ${err.message}`);
        return;
      }
    }
    setTab(next);
  };

  return (
    <div className="admin">
      <Head>
        <title>Portfolio admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <header className="top">
        <div>
          <h1>Portfolio admin</h1>
          <p>Edit your CV and site content, then publish it to GitHub.</p>
        </div>
        {data && (
          <div className="top__actions">
            <a href="/" target="_blank" rel="noopener noreferrer">
              View site ↗
            </a>
            <button type="button" className="ghost" onClick={signOut}>
              Log out
            </button>
            <button type="button" className="primary" onClick={publish} disabled={busy || (!dirty && tab !== "__raw")}>
              {dirty || tab === "__raw" ? "Publish changes" : "No changes"}
            </button>
          </div>
        )}
      </header>

      {status.text && <p className={`status status--${status.tone || "info"}`} role="status">{status.text}</p>}

      {!data ? (
        checking ? (
          <p className="muted">Checking your session…</p>
        ) : missing.length ? (
          <div className="card login">
            <h2>Admin is not set up yet</h2>
            <p>
              In Vercel, open the project → <strong>Settings → Environment Variables</strong> and add:
            </p>
            <ul className="muted">
              {missing.map((name) => (
                <li key={name}>
                  <code>{name}</code>
                </li>
              ))}
            </ul>
            <p>Then redeploy the site and open this page again.</p>
          </div>
        ) : (
          <form className="card login" onSubmit={logIn}>
            <h2>Log in</h2>
            <label className="field">
              <span className="field__label">Username</span>
              <input
                type="text"
                autoComplete="username"
                required
                value={login.username}
                onChange={(e) => setLogin({ ...login, username: e.target.value })}
              />
            </label>
            <label className="field">
              <span className="field__label">Password</span>
              <input
                type="password"
                autoComplete="current-password"
                required
                value={login.password}
                onChange={(e) => setLogin({ ...login, password: e.target.value })}
              />
            </label>
            <button type="submit" className="primary" disabled={busy}>
              {busy ? "Logging in…" : "Log in"}
            </button>
          </form>
        )
      ) : (
        <div className="layout">
          <nav className="tabs" aria-label="Content sections">
            {Object.keys(data).map((k) => (
              <button type="button" key={k} className={tab === k ? "is-on" : ""} onClick={() => leaveRaw(k)}>
                {TAB_LABELS[k] || humanize(k)}
              </button>
            ))}
            <button type="button" className={tab === "__files" ? "is-on" : ""} onClick={() => leaveRaw("__files")}>
              Files & images
            </button>
            <button type="button" className={tab === "__raw" ? "is-on" : ""} onClick={openRaw}>
              Raw JSON
            </button>
          </nav>

          <section className="card panel">
            {tab === "__files" ? (
              <div className="files">
                <h2>Files & images</h2>
                <div className="fileBox">
                  <h3>CV (PDF)</h3>
                  <p>
                    Replaces <code>{data.person.cv}</code>. Every "Download CV" button on the site uses this file.
                  </p>
                  <input type="file" accept="application/pdf" disabled={busy} onChange={(e) => uploadFile(e.target, "cv", "CV")} />
                </div>
                <div className="fileBox">
                  <h3>Profile photo</h3>
                  <p>
                    Current: <code>{data.person.photo}</code>. Upload a JPG, PNG or WebP (portrait, about 864×1080, under 3 MB).
                  </p>
                  <input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={(e) => uploadFile(e.target, "photo", "Photo")} />
                </div>
                <div className="fileBox">
                  <h3>Banner background</h3>
                  <p>
                    {data.hero.background ? (
                      <>
                        Current: <code>{data.hero.background}</code>.{" "}
                      </>
                    ) : (
                      "None: the banner uses the plain dark design. "
                    )}
                    Upload a wide JPG, PNG or WebP (about 1920×1080, under 3 MB). It is dimmed so the text stays readable.
                  </p>
                  {data.hero.background && (
                    <p>
                      <img className="thumb thumb--wide" src={data.hero.background} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />
                    </p>
                  )}
                  <input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={(e) => uploadFile(e.target, "background", "Banner background")} />
                  {data.hero.background && (
                    <button type="button" className="ghost small" disabled={busy} onClick={() => setData(setIn(data, IMAGE_FIELDS.background, ""))}>
                      Remove background
                    </button>
                  )}
                </div>
                <div className="fileBox">
                  <h3>Share preview image</h3>
                  <p>
                    Shown when the site link is shared on WhatsApp, LinkedIn and others.{" "}
                    {data.site.shareImage ? (
                      <>
                        Current: <code>{data.site.shareImage}</code>.{" "}
                      </>
                    ) : (
                      "None: link previews use the profile photo. "
                    )}
                    Upload a 1200×630 JPG or PNG, under 3 MB.
                  </p>
                  {data.site.shareImage && (
                    <p>
                      <img className="thumb thumb--wide" src={data.site.shareImage} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />
                    </p>
                  )}
                  <input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={(e) => uploadFile(e.target, "share", "Share preview image")} />
                  {data.site.shareImage && (
                    <button type="button" className="ghost small" disabled={busy} onClick={() => setData(setIn(data, IMAGE_FIELDS.share, ""))}>
                      Remove share image
                    </button>
                  )}
                </div>
              </div>
            ) : tab === "__raw" ? (
              <div>
                <h2>Raw JSON</h2>
                <p className="muted">For advanced edits. The JSON must stay valid to publish.</p>
                <textarea className="raw" spellCheck="false" value={raw} onChange={(e) => setRaw(e.target.value)} />
              </div>
            ) : (
              <div>
                <h2>{TAB_LABELS[tab] || humanize(tab)}</h2>
                <Editor value={data[tab]} path={[tab]} onChange={(v) => setData({ ...data, [tab]: v })} />
              </div>
            )}
          </section>
        </div>
      )}

      <style jsx global>{`
        body {
          background: #0f1530;
        }
        .admin {
          --bg: #0f1530;
          --card: #18214a;
          --line: #2c3874;
          --text: #e8ecfa;
          --muted: #a3accb;
          --accent: #f4b740;
          max-width: 1180px;
          margin: 0 auto;
          padding: 28px 20px 80px;
          color: var(--text);
          font-family: "Instrument Sans", system-ui, sans-serif;
          font-size: 15px;
        }
        .admin h1 {
          margin: 0;
          font-size: 28px;
        }
        .admin h2 {
          margin: 0 0 14px;
          font-size: 20px;
        }
        .admin h3 {
          margin: 0 0 6px;
          font-size: 16px;
        }
        .admin p {
          color: var(--muted);
          margin: 4px 0 12px;
          line-height: 1.5;
        }
        .admin code {
          background: #0f1530;
          padding: 1px 6px;
          border-radius: 4px;
          font-size: 13px;
        }
        .top {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 18px;
        }
        .top__actions {
          display: flex;
          gap: 10px;
          align-items: center;
        }
        .top__actions a {
          color: var(--muted);
        }
        .admin button {
          font: inherit;
          cursor: pointer;
          border-radius: 8px;
          border: 1px solid var(--line);
          background: #222e5e;
          color: var(--text);
          padding: 8px 14px;
        }
        .admin button:disabled {
          opacity: 0.45;
          cursor: default;
        }
        .admin button.primary {
          background: var(--accent);
          border-color: var(--accent);
          color: #131b36;
          font-weight: 700;
        }
        .admin button.ghost {
          background: transparent;
        }
        .admin button.danger:hover:not(:disabled) {
          border-color: #ff7a7a;
          color: #ff9a9a;
        }
        .card {
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 14px;
          padding: 22px;
        }
        .login {
          max-width: 640px;
        }
        .grid3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }
        .field {
          display: block;
          margin-bottom: 14px;
        }
        .field__label {
          display: block;
          font-size: 12px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 5px;
        }
        .admin input[type="text"],
        .admin input[type="password"],
        .admin input[type="number"],
        .admin input:not([type]),
        .admin textarea {
          width: 100%;
          box-sizing: border-box;
          background: #0f1530;
          border: 1px solid var(--line);
          border-radius: 8px;
          color: var(--text);
          padding: 9px 11px;
          font: inherit;
          line-height: 1.45;
        }
        .admin textarea {
          resize: vertical;
        }
        .admin input:focus,
        .admin textarea:focus {
          outline: 2px solid var(--accent);
          outline-offset: 1px;
        }
        .check {
          display: flex;
          gap: 8px;
          align-items: center;
          margin-bottom: 16px;
          color: var(--muted);
        }
        .status {
          padding: 10px 14px;
          border-radius: 10px;
          border: 1px solid var(--line);
          background: var(--card);
          color: var(--text) !important;
        }
        .status--ok {
          border-color: #7fd1a8;
        }
        .status--error {
          border-color: #ff7a7a;
        }
        .layout {
          display: grid;
          grid-template-columns: 210px 1fr;
          gap: 18px;
          align-items: start;
        }
        .tabs {
          display: flex;
          flex-direction: column;
          gap: 4px;
          position: sticky;
          top: 16px;
        }
        .tabs button {
          text-align: left;
          background: transparent;
          border-color: transparent;
        }
        .tabs button.is-on {
          background: var(--card);
          border-color: var(--line);
          color: var(--accent);
        }
        .obj > .field:last-child {
          margin-bottom: 0;
        }
        .list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .row {
          display: grid;
          grid-template-columns: 40px 1fr;
          gap: 10px;
          border: 1px solid var(--line);
          border-radius: 10px;
          padding: 12px;
          background: rgba(15, 21, 48, 0.4);
        }
        .row--simple {
          border: 0;
          padding: 0;
          background: transparent;
          grid-template-columns: 112px 1fr;
          align-items: start;
        }
        .row__tools {
          display: flex;
          flex-direction: column;
          gap: 4px;
          align-items: center;
        }
        .row--simple .row__tools {
          flex-direction: row;
        }
        .row__tools button {
          padding: 2px 7px;
          font-size: 13px;
        }
        .row__num {
          font-size: 12px;
          color: var(--muted);
          min-width: 18px;
          text-align: center;
        }
        .add {
          align-self: flex-start;
          border-style: dashed !important;
          background: transparent !important;
        }
        .fileBox {
          border: 1px solid var(--line);
          border-radius: 10px;
          padding: 16px;
          margin-bottom: 14px;
        }
        .fileBox input[type="file"] {
          margin-right: 12px;
        }
        .thumb--wide {
          display: block;
          width: 100%;
          max-width: 360px;
          aspect-ratio: 1200 / 630;
          object-fit: cover;
          border-radius: 8px;
          border: 1px solid var(--line);
        }
        .raw {
          min-height: 60vh;
          font-family: "JetBrains Mono", monospace !important;
          font-size: 13px !important;
        }
        .muted {
          color: var(--muted);
        }
        @media (max-width: 760px) {
          .layout,
          .grid3 {
            grid-template-columns: 1fr;
          }
          .tabs {
            position: static;
            flex-direction: row;
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}
