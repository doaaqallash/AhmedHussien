# Ahmed Hussein Portfolio

Static portfolio for Ahmed Hussein, Digital Marketing Manager.

## Deploy from GitHub to Cloudflare Pages

Keep this README and the `public` directory at the repository root. Commit the extracted files to the `main` branch.

In Cloudflare, create a Pages project and connect this GitHub repository. Use these settings.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | Leave blank |
| Build output directory | `public` |
| Root directory | Leave blank |

Cloudflare Pages serves the files in `public`. Commit future website updates to `main` to publish them automatically once the Git integration is active.

## Preview locally

Extract the entire ZIP, then open `public/index.html` in a browser. Keep the `assets`, `contact`, `projects`, and `work` folders inside `public`.
