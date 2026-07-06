# GS1 Digital Link Hub

A content knowledge base for CPG brands on **GS1 Digital Link**, **GS1 QR Codes**, and the **Sunrise 2027** 2D barcode transition. Built by [Scanova](https://scanova.io/).

Live: served under `/gs1-digital-link` (basePath), designed to slot into `https://scanova.io/gs1-digital-link` via reverse proxy with zero path rewrites.

## Stack

- Next.js (App Router, static generation) + Tailwind CSS v4
- Markdown content in `content/*.md` with YAML frontmatter (title, description, category, order, takeaways, FAQ)
- Design tokens matched to scanova.io (Inter, `#C0392B` primary, `#121314` text)

## SEO / AEO

- Per-article `Article`, `BreadcrumbList`, and `FAQPage` JSON-LD
- `sitemap.xml`, `robots.txt`, and `llms.txt` (AI answer-engine index)
- Key-takeaways blocks and standalone FAQ answers for answer-engine extraction
- Canonical URLs via `NEXT_PUBLIC_SITE_URL` (set this when moving to scanova.io)

## Content model

Articles live in `content/<slug>.md`. Categories are defined in `lib/site.ts`:
foundations, standard, sunrise-2027, implementation, use-cases, measurement.

All quotes and statistics in the content were gathered from verified primary
sources (GS1 UK/Tesco pilot retrospectives, GitHub issues, Hacker News, trade
press, EU Commission pages) — sources are linked inline.

## Develop

```bash
npm install
npm run dev   # http://localhost:3000/gs1-digital-link
npm run build
```

## Deploy

Deployed on Vercel. To point canonicals at the final home:

```bash
vercel env add NEXT_PUBLIC_SITE_URL production   # e.g. https://scanova.io
```
