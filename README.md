# My webResume

click me https://wajahatali.vercel.app/

## Editing content

All site content is in `src/data/profile.json`. Edit it at `/admin`:
log in, change any field, upload a new CV PDF or photo, and press **Publish changes**.
The admin commits to GitHub and Vercel rebuilds the site in 1–3 minutes.

### One-time setup (Vercel → Project → Settings → Environment Variables)

| Name | Value |
|---|---|
| `ADMIN_USERNAME` | the login name for `/admin` |
| `ADMIN_PASSWORD` | a long password for `/admin` |
| `GITHUB_TOKEN` | a GitHub fine-grained token with access to only this repository and **Contents: Read and write** |
| `GITHUB_REPO` | optional, defaults to `wajahat-dev/resume` |
| `GITHUB_BRANCH` | optional, defaults to `master` |

Redeploy after adding them. Changing the password or token logs everyone out.
