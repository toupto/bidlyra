# Bidlyra

Bidlyra finds government tenders that fit your business, checks if you are eligible and prepares the bid papers.

The marketing website, built with [Next.js](https://nextjs.org) (App Router, TypeScript). Every page is pre-rendered as static HTML.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Deploy to Vercel, Netlify or any Node host. Old `.html` addresses (such as `/pricing.html`) redirect to the new clean URLs.

## Where things are

| Path | What it holds |
| --- | --- |
| `app/` | One folder per page (`page.tsx`), plus `layout.tsx` and `not-found.tsx` |
| `app/styles/` | `style.css` (shared layout) and `brand.css` (colours and fonts) |
| `app/fonts/` | Self-hosted web fonts |
| `components/` | `Header`, `Footer`, `LeadForm` (the forms) and `Demo` (the interactive demo on the home page) |
| `lib/site.ts` | Site name, URL, email and the form endpoint |
| `public/` | Logos, favicon, share image, `robots.txt`, `sitemap.xml` |

## Before going live

1. If you buy a different domain, replace `bidlyra.com` in `lib/site.ts`, `app/layout.tsx`, `public/robots.txt` and `public/sitemap.xml`.
2. Create the mailboxes hello@bidlyra.com and partners@bidlyra.com.
3. To receive form entries directly, set `NEXT_PUBLIC_FORM_ENDPOINT` to a Formspree or Web3Forms URL (or paste it into `lib/site.ts`). Until then, forms open the visitor's email app.
4. Have the privacy policy and terms reviewed, and confirm the prices.
