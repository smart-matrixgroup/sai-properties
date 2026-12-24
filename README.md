# SAI Properties FZ-LLC: website (React + Vite)

Live: https://saipropertiesfzllc.com/ (the old address https://smart-matrixgroup.github.io/sai-properties/ redirects there). The address is set in one place, `site-url.mjs`.
Admin panel: https://saipropertiesfzllc.com/sm-admin/ (the old /SM-ADMIN/ still works, it forwards there)

## How it works
- Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).
  If any check fails, the live site stays as it was.
- The admin panel edits `content/*.json` and the photos in `public/assets/img/cms/`.
  Publish in the admin saves one commit to `main` through the admin server in `worker/`, and that commit starts the build.

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # output: dist/ (checks the content, builds, prerenders, checks every file is there)

## Where things live
| Path | What it holds |
|---|---|
| `content/` | Projects, construction updates, services and contact details. The admin panel edits these. |
| `src/content-rules.js` | Field lengths and rules. The admin, the admin server and the build all use these. |
| `src/components/` | One file per section of the page. |
| `src/site/initSite.js` | Motion and interactivity. |
| `src/styles/style.css` | All styling. |
| `src/admin/`, `sm-admin/` | The admin panel. |
| `src/preview-bridge.js` | Click-to-edit inside the admin preview. Visitors never load it. |
| `worker/` | The admin server, a Cloudflare Worker: sign-in, save, history, restore. |
| `scripts/` | Build checks and prerender. |
| `public/assets/` | Images, video and icons. |

## Admin server (worker/)
- Deploy from `worker/`: `npx wrangler deploy`.
- Secrets (`npx wrangler secret put <NAME>`):
  - `GITHUB_TOKEN`: a fine-grained token for this repository only, with Contents read and write and Actions read.
  - `USERS`: the editor logins. Make them with `node make-logins.mjs <folder> "<email>|<name>"`.
  - `SESSION_SECRET`: random text.
- The `AUTH` KV store keeps passwords changed in the admin and locks an email for 15 minutes after 8 wrong passwords.
- To test locally: make a test branch (`git push origin main:admin-test`), run `node worker/dev.mjs` (it saves only to `admin-test`, never to `main`), and delete the branch afterwards.
