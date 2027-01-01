# Howard Wang Portfolio

Static new Vite React portfolio for [howardwang129.com](https://howardwang129.com). The site builds to `dist/` and is deployed to an IONOS Ubuntu VPS running Nginx by GitHub Actions.

## Local Development

```bash
npm ci
npm run dev
```

Use Node.js 24.22.1 (LTS), as pinned in `.node-version`. GitHub Actions reads the same file.
This version includes the [October 21, 2026 Node.js security fixes](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases).
Node.js is used for development and builds; Nginx serves the generated static files in production.

Useful checks:

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Project Structure

```text
src/
├── App.tsx
├── data/
│   ├── posts/          # One .tsx file per blog post
│   ├── posts.ts
│   └── projects.ts
├── main.tsx
└── styles.css
```

Project cards are edited in `src/data/projects.ts`. Contact links and page sections are edited in `src/App.tsx`.

To publish a post, copy an existing file in `src/data/posts/` and update its unique `/blog/...` link, title, date (`YYYY-MM-DD`), byline, and body. The build picks up every post in that folder and lists them newest first.

## Required GitHub Secrets

- `IONOS_HOST`
- `IONOS_USER` set to `prod`
- `IONOS_SSH_KEY` for the website only
- `IONOS_SSH_KNOWN_HOSTS` containing the verified VPS host key line
- `IONOS_PORT`, optional, defaults to `22`
- `IONOS_DEPLOY_PATH`, set to `/home/prod/website` or left unset

## VPS Layout

The `prod` user owns the releases. Give the Nginx worker traversal access through `/home/prod` and `/home/prod/website` and read access to the public files. Deployment needs no sudo access.

```text
/home/prod/website/
├── current -> releases/<active-release>
├── releases/
└── shared/
```

Nginx should serve `/home/prod/website/current` with SPA fallback:

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    root /home/prod/website/current;
    index index.html;

    access_log /var/log/nginx/personal-site.access.log;
    error_log /var/log/nginx/personal-site.error.log;

    gzip on;
    gzip_types text/plain text/css application/javascript application/json image/svg+xml;

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        try_files $uri =404;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

After DNS points to the VPS, install HTTPS:

```bash
sudo certbot --nginx -d example.com -d www.example.com
```

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`. The workflow installs dependencies, lints, builds, uploads `dist/` to a timestamped release directory, switches `current` atomically, and keeps only the active release plus one previous release.

Rollback on the VPS:

```bash
cd /home/prod/website/releases
PREVIOUS="$(ls -1dt */ | sed -n '2p')"
ln -sfn "/home/prod/website/releases/${PREVIOUS%/}" /home/prod/website/current
```
