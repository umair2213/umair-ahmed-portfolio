# Umair Ahmed — AI Engineer Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide.

## Develop
```
npm install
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
The form uses a `mailto:` link, with no backend, SMTP or credentials. On submit, the fields are validated in
the browser, then a `mailto:` URL is built (recipient `profile.email`, subject from the Subject field or
"Portfolio Contact", and name, email and message in the body, all URL-encoded) and opened. The visitor's
own email app opens with the message ready, and they press Send there. The site never sends mail itself,
so the page only says the email app was opened, not that the message was delivered.

Limitation: some email apps or browsers truncate very long `mailto:` links, so very long messages may
arrive cut off. The visible contact email address is the fallback.

No environment variables are needed. To change the recipient, edit `email` in `src/data/profile.ts`.

## Deploy
Import the repo in Vercel (framework auto-detected). Set `siteUrl` in `src/data/profile.ts` to the final domain.
