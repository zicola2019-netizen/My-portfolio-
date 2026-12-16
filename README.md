# Portfolio

Personal site for Mina Youssef: electronics and computers engineering student, building IoT
systems end to end.

**Stack:** Next.js (App Router), TypeScript, plain CSS. No UI kit, no template.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Deploy

Vercel detects Next.js automatically. Import the repo at <https://vercel.com/new> and deploy;
no environment variables are needed.

## Layout

- `src/app/page.tsx` - page content: projects, stack, about, contact
- `src/app/globals.css` - all styling
- `public/shots/` - project screenshots
