# Umair Ahmed — AI Engineer Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide · Nodemailer.

## Develop
```
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Content
- `src/data/profile.ts`: identity, intro, links
- `src/data/projects.ts`: projects and their assets
- `src/data/experience.ts`: experience, skills, certifications, writing
- `public/assets/`: profile photo, CV, project screenshots and demo videos

## Theme
Light is the default. The toggle in the navbar switches to a dark theme and stores the choice in
`localStorage` under `theme`. An inline script in `src/app/layout.tsx` applies the saved theme before first
paint, so there is no flash. Colours are CSS tokens in `src/app/globals.css`; dark values live under
`:root[data-theme="dark"]`.

## Contact form
The form posts to `src/app/api/contact/route.ts` (Node.js runtime). The route validates and length-limits
every field, rejects oversized bodies, ignores submissions that fill the hidden honeypot field, and
rate-limits each client to 5 submissions per 10 minutes (in memory, so it is per server instance).

The email is sent through Gmail SMTP from the authenticated `GMAIL_USER` account to `CONTACT_TO_EMAIL`.
The visitor's address is set as `Reply-To` only. Credentials never reach the browser, and the route
logs only an error code on failure, never the message or the password.

### Environment variables
| Name | Purpose |
|---|---|
| `GMAIL_USER` | Gmail address that sends the mail |
| `GMAIL_APP_PASSWORD` | 16-character Google App Password (not your normal password) |
| `CONTACT_TO_EMAIL` | Inbox that receives messages (defaults to `profile.email`) |

### Generating a Gmail App Password
1. Turn on 2-Step Verification for the Google account: https://myaccount.google.com/security
2. Open https://myaccount.google.com/apppasswords, create an app password (name it e.g. "Portfolio"), and copy the 16 characters.
3. Put it in `.env.local` as `GMAIL_APP_PASSWORD=...`. Spaces in the password are ignored.

### Local setup
Create `.env.local` (git-ignored) from `.env.example` and restart `npm run dev`.

### Vercel setup
Project → Settings → Environment Variables → add `GMAIL_USER`, `GMAIL_APP_PASSWORD` and `CONTACT_TO_EMAIL`
for Production (and Preview if wanted), then redeploy. Do not commit real values.

## Deploy
Import the repo in Vercel (framework auto-detected). Set `siteUrl` in `src/data/profile.ts` to the final domain.
