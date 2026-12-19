# Simmerly Web

The agency website for Simmerly Web. Next.js 16 + Tailwind CSS v4, built as a static site.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where to change things

- `src/site.config.ts`: name, links (Messenger, Facebook, Instagram, email, portfolio), demos, packages, prices and add-ons.
- `src/app/page.tsx`: all page text and sections (FAQ and steps are near the top of the file).
- `src/app/layout.tsx`: page title, description and link preview text.
- `src/lib/interactions.ts`: all animations and interactive parts.
- `public/`: logo, founder photo and demo screenshots.

## Put it on GitHub

```bash
git init
git add .
git commit -m "Simmerly Web site"
git branch -M main
git remote add origin https://github.com/HarsimarToor<HarsimarToor>/simmerly-web.git
git push -u origin main
```

(Create an empty repository called `simmerly-web` on GitHub first, without a README.)

## Deploy on Vercel

1. vercel.com → Add New → Project → import the `simmerly-web` repository.
2. Leave every setting as it is (Vercel detects Next.js) and press Deploy.
3. Your site is live at `https://<project-name>.vercel.app`.

The site uses its Vercel address for link previews, the sitemap and robots.txt automatically. When you buy simmerlyweb.com, add it under Project → Settings → Domains and set it as the production domain, then redeploy.
