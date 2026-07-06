---
title: "Your GS1 Digital Link Rollout: A 90-Day Roadmap"
description: "A phased 90-day plan for CPG brands adopting GS1 Digital Link: audit GTINs, pick a domain and resolver strategy, and ship a one-SKU QR pilot that scans."
category: implementation
order: 31
updated: "2026-07-06"
takeaways:
  - "The $30 GTIN fee is a rounding error — the real cost of a GS1 Digital Link rollout is internal: GTIN audits, packaging artwork updates, destination content, and retailer compliance verification."
  - "Tesco ran two years of pilots before converting a single own-label product range to GS1-powered QR codes, so a 90-day plan buys you a credible pilot, not a finished rollout."
  - "Hosting your Digital Link URIs on a brand-owned subdomain like id.yourbrand.com is the portability hedge: you can re-point DNS to a new resolver vendor without ever reprinting packaging."
  - "Dual-marking — keeping the UPC or EAN next to the new QR code — is the recommended transition state until every retailer you sell through can scan 2D barcodes at the point of sale."
  - "Start with one high-volume, simple-substrate SKU: paper or glued labels print reliably, while flow wrap and translucent film are the hardest surfaces to get a scannable code onto."
faq:
  - q: "How long does a GS1 Digital Link rollout actually take?"
    a: "Plan 90 days to get one pilot SKU on shelf with a working GS1 QR code, and expect the full portfolio to take much longer. Tesco, with GS1 UK's direct support, spent two years in pilots before converting its first complete product range. The 90-day window covers audit, decisions, artwork, verification, and a limited production run — not a portfolio-wide conversion."
  - q: "What does GS1 Digital Link implementation cost?"
    a: "GS1 US charges $30 one-time for a single GTIN, and generating Digital Link URIs from a licensed GTIN is free. The dominant costs are internal: auditing your GTIN data, revising packaging artwork, producing the web content behind each code, verifying print quality, and coordinating with retailers. Budget for people and process, not license fees."
  - q: "Do I need to remove the UPC barcode when I add a GS1 QR code?"
    a: "No — keep it. GS1's Sunrise 2027 guidance recommends dual-marking, printing the linear barcode and the 2D code side by side during the transition, because not every retailer's point of sale can scan 2D codes yet. Remove the linear code only when the retailers you sell through confirm 2D readiness at checkout."
  - q: "Should my QR codes use my own domain or my vendor's domain?"
    a: "Use a subdomain you own, such as id.yourbrand.com. Printed packaging can live in market for years, and if the URI in the code points at a vendor's domain, switching providers means reprinting packaging. With your own subdomain, you re-point DNS to a new resolver and every code already in the field keeps working."
  - q: "Which SKU should I pick for the pilot?"
    a: "Pick one SKU with clean GTIN data, a paper or glued-label substrate, decent volume, and a retailer relationship where you can test scanning at the point of sale. Avoid flow wrap and translucent films for the first run — they are the hardest substrates to print a reliably scannable code on — and avoid SKUs mid-redesign."
---

Sunrise 2027 has a date, but your artwork calendar is the real deadline: packaging you approve this year is what will be on shelf when retailers start scanning 2D codes at checkout. Tesco needed two years of pilots before it converted one product range. This roadmap compresses the part you control — audit, decisions, and a one-SKU pilot — into 90 days.

> "Tesco moving to QR codes powered by GS1 across an entire range marks a significant step forward for UK retail."
>
> — Anne Godfrey, CEO, GS1 UK, via [GS1 UK](https://www.gs1uk.org/insights/news/Tesco-becomes-the-first-UK-supermarket-to-transition-an-entire-product-range-to-QR-codes-powered-by-GS1)

That announcement came in April 2026 — after two years of pilots on real production lines. If a top-four UK grocer with GS1 UK embedded in the project needed that long, the lesson for your brand is not "wait." It's "start now, with one SKU."

## Where the money actually goes

Before the plan, correct the budget conversation. A single GTIN from GS1 US costs $30 one-time, and turning a licensed GTIN into a Digital Link URI costs nothing. Nobody's rollout fails on license fees.

The real spend is internal:

| Cost line | What it involves | Who owns it |
|---|---|---|
| GTIN hygiene audit | Reconciling GTINs, fixing 14-digit padding, retiring zombie codes | Master data / supply chain |
| Artwork updates | New QR placement, dual-marking layout, print-spec revisions per SKU | Packaging / design agency |
| Destination content | The mobile page(s) every scan lands on, per SKU or per range | Brand / digital |
| Compliance verification | ISO print-quality grading, POS scan testing, retailer sign-off | Quality / sales |

Get this wrong and the downside is not a wasted fee — it's a reprint:

> "It's millions of pounds that are lost, hundreds of hours added."
>
> — Roshni Shah, Engagement Manager, QR Programme, GS1 UK, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

## Days 1–30: Audit what you already have

Spend the first month establishing facts. Four workstreams, run in parallel:

**1. GTIN hygiene.** Pull every active GTIN and check: is it licensed to you (not a reseller or a defunct prefix)? Does the product data behind it match what's on pack? Digital Link URIs require the GTIN as 14 digits, zero-padded on the left — `9506000134352` becomes `09506000134352`. Wrong padding is a conformance failure even though the code appears to scan fine on a phone.

**2. Current pack QRs.** Inventory every QR code already on your packaging. Most existing pack QRs are plain marketing URLs — they scan on phones but carry no structured GTIN, so they do nothing at POS and nothing for compliance. Decide per SKU: replace, or run both temporarily. Sophie Christie of Tesco's quality team notes QR codes are already "taking up quite a lot of important real estate on pack," so plan placement deliberately rather than adding a third code.

**3. GS1 membership status.** Confirm your membership is current, your prefix licenses are in good standing, and you know your GS1 Member Organisation contact. Many MOs now run 2D transition programs with test equipment and pilot support — Tesco's project ran hand-in-hand with GS1 UK — and you will want yours in the loop by day 90.

**4. Pilot SKU shortlist.** Score candidates on: GTIN data cleanliness, substrate (paper and glued labels print QR codes far more reliably than flow wrap or translucent film), line speed, volume, and whether a retailer partner will test it at checkout. Pick one winner and one backup.

## Days 31–60: Make the four decisions

Month two is decision month. Each of these is cheap to decide now and expensive to reverse after printing.

**Decision 1: Domain strategy.** Put your Digital Link URIs on a brand-owned subdomain — `id.yourbrand.com` — not a vendor's domain and not a generic default. This is the portability hedge: packaging lives in market for years, and if the printed URI belongs to a vendor, leaving that vendor means reprinting packaging. If it's your subdomain, you re-point DNS and every printed code follows you.

```text
https://id.yourbrand.com/01/09506000134352
```

**Decision 2: Resolver build vs. buy.** You don't need a resolver at all for basic POS compliance — you need one for analytics, flexibility, and serving different audiences from one code. Weigh GS1's open-source Resolver CE (explicitly not supported by GS1, and you own uptime for every printed code) against managed platforms. This decision is big enough that we cover it separately in [Build vs. Buy: Your GS1 Resolver Decision](/gs1-digital-link/build-vs-buy-gs1-resolver).

**Decision 3: Destination content.** Every scan must land somewhere useful on a phone. Decide what the pilot SKU's page shows — ingredients, provenance, usage, promotion — who builds it, and who keeps it current. A dead or stale destination is the most common connected-packaging failure.

**Decision 4: Static vs. serialized.** A static code (same URI on every unit of the SKU) works with your existing flexo or offset plates. Serialized codes (unique per unit, e.g. adding `/21/` serials) force digital or hybrid printing and a data pipeline to match. For a first pilot, static at product or batch level is almost always the right call:

```text
https://id.yourbrand.com/01/09506000134352/10/LOT2607?17=270413
```

## Days 61–90: Ship the pilot

**Artwork (days 61–70).** Brief the dual-marking layout: 2D code and linear barcode on the same panel, near each other, with correct quiet zones. Follow the print specs in [Printing GS1 QR Codes That Actually Scan](/gs1-digital-link/packaging-print-guidelines-qr) — module size, substrate, and ink behavior decide whether the code survives the press.

**Verification (days 71–80).** Validate the URI syntax before anything is printed, grade printed samples against ISO/IEC 15415, and scan-test on multiple phones *and* on actual retail scanners — phone-scannability does not guarantee POS-scannability. Work through the full [pre-press verification checklist](/gs1-digital-link/testing-verification-gs1-qr) rather than trusting a single test scan.

**Retailer coordination (days 81–90).** Tell your retail partners what's changing on pack and when. Confirm whether their POS can read QR codes with Digital Link URIs yet — most transition guidance assumes dual-marking precisely because [retailer readiness is uneven](/gs1-digital-link/retailer-pos-readiness). Agree on what happens if a store lane can't scan the 2D code (answer: the linear barcode is still there — that's why you dual-mark).

Then run a limited production batch, verify samples off the actual line at actual line speed, and put it on shelf.

## What the 90 days deliberately excludes

This plan does not convert your portfolio, serialize anything, or build a loyalty program. Tesco's sequence — two years of pilots, then one own-label sausage range — is the realistic shape of adoption. The 90-day pilot exists to surface your organization's specific friction (artwork cycles, data gaps, press limitations, retailer questions) while the stakes are one SKU, not two hundred. Everything you learn becomes the template for wave two.

It also excludes anything you can't reverse cheaply. Don't commit the whole portfolio to a resolver vendor in month one, don't serialize before static codes work, and don't strip the UPC from any pack until the retailers carrying it confirm 2D readiness at the lane. The pilot's job is to make those bigger bets with evidence instead of vendor slideware — and to give your packaging, data, and quality teams one shared, concrete reference point ("the pilot SKU") for every conversation that follows.

## Bottom line

Ninety days is enough to audit your GTINs, lock the four decisions that are expensive to reverse — your domain, your resolver approach, your content plan, and static vs. serialized — and get one dual-marked SKU through artwork, verification, and a retailer conversation. The fee is $30; the work is internal; the deadline is your artwork calendar, not December 2027. Tesco needed two years. Your best move is to spend the next three months making your second SKU easy.
