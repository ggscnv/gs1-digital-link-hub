---
title: "Transparency on Pack: Sustainability Stories Shoppers Verify"
description: "Ingredient checks are the highest-intent pack scan. How GS1 Digital Link serves shoppers, regulators, and recyclers from one QR — without greenwashing."
category: use-cases
order: 43
updated: "2026-07-06"
takeaways:
  - "68% of consumers who scan pack QR codes do so to check ingredients, making transparency the highest-intent scan moment on packaging."
  - "Blue Bite found 57% of consumers are more likely to buy after connecting with a product through packaging — transparency scans convert."
  - "EU wine e-labels have been live since December 2023, and the rules prohibit marketing content and user tracking behind the compliance QR — which is why linkType-based resolution matters."
  - "GS1 Digital Link lets one printed code serve the consumer story, regulator data, and recycler instructions as separate destinations resolved by link type."
  - "52.1% of brands cite anti-counterfeiting as a top driver of connected packaging adoption, because verification and transparency run on the same infrastructure."
faq:
  - q: "Why is transparency the highest-intent QR scan moment?"
    a: "Because the shopper initiates it with a purchase decision pending. 68% of pack-QR scanners are checking ingredients, and Blue Bite's consumer research found 57% of consumers are more likely to buy after connecting with a product through packaging. Unlike a promotion, a transparency scan is the shopper interrogating your product — answering well converts, and stonewalling costs the sale."
  - q: "Can I put marketing content behind an EU wine e-label QR code?"
    a: "No. Since 8 December 2023, EU wine e-labels may carry the nutrition declaration and ingredients list, but the content must be strictly factual — no marketing content and no user tracking are allowed behind the compliance QR. Energy value and allergens must remain on the physical label. Brands that want both compliance and storytelling need linkType-based resolution or separate codes."
  - q: "What is linkType resolution and why does it matter for sustainability content?"
    a: "A GS1-conformant resolver reads the linkType a scanner requests and redirects to the matching destination: product information for a consumer, structured compliance data for a regulator, sorting instructions for a recycler. One printed QR code serves all three audiences with separate content, which keeps factual compliance pages clean while your brand story lives at its own destination."
  - q: "When do Digital Product Passports become mandatory in the EU?"
    a: "In stages. The ESPR entered into force in July 2024; the first Working Plan (April 2025) prioritizes textiles, furniture, mattresses, tyres, iron and steel, and aluminium. EV and industrial batteries need passports from 18 February 2027 under the Battery Regulation. Textile delegated acts are expected around 2027, applying roughly 18 months later — so textile DPPs land in practice around late 2028–2029."
  - q: "How do I make sustainability claims without greenwashing?"
    a: "Tie every claim to data a scanner can verify. A batch identifier (Application Identifier 10) in the code lets the landing page show the actual origin, catch date, or farm for that specific unit — MOWI did this for Atlantic salmon at mass scale. 'Sustainably sourced' as a slogan invites skepticism; the same claim resolved to this batch's verifiable record is evidence."
---

When a shopper scans your pack, they're usually not looking for fun — 68% of the time they're checking ingredients. That makes transparency the highest-intent moment in connected packaging: the scanner is standing at the shelf or the pantry, purchase decision live, interrogating your product. Answer well and it pays — [Blue Bite](https://www.prnewswire.com/news-releases/blue-bite-2022-connected-products-us-consumer-trend-report-reveals-57-percent-of-consumers-more-likely-to-buy-from-qr-and-nfc-connected-packaging-301645493.html) found 57% of consumers are more likely to buy after connecting with a product through its packaging.

This article covers how to build transparency and sustainability storytelling on a GS1 Digital Link QR — and why the regulatory fine print makes the architecture matter as much as the content.

## The highest-intent scan you'll ever get

Rank the reasons people scan packaging and transparency wins on intent. A promotion scan is opportunistic; an ingredient check is a purchase decision in progress. The 68% ingredient-check figure (via [QR Insights](https://www.qr-insights.com/blog/2026-03-19-connected-packaging-cpg-qr-codes-2026)) means the majority of your scanners arrive with a question, and the 57% purchase-likelihood lift from Blue Bite means answering it moves revenue, not just engagement.

Brands see the same thing from the inside: in Appetite Creative's 2025 survey, 51.9% named sustainability and recycling information as a value driver of connected packaging — fourth on the list, but climbing as regulation converges with it.

## Regulation is converging with your marketing

The transparency scan is becoming law, on staggered timelines:

| Regulation | What it requires | Key dates |
|---|---|---|
| [EU wine e-labels](https://agriculture.ec.europa.eu/media/news/new-rules-wine-labelling-enter-application-2023-12-07_en) | Nutrition declaration + ingredients, deliverable via QR | Live since 8 Dec 2023 |
| [ESPR / Digital Product Passport](https://environment.ec.europa.eu/strategy/circular-economy/ecodesign-sustainable-products-regulation_en) | Digital identity card per product: materials, carbon footprint, repairability, end-of-life | In force 18 Jul 2024; first [Working Plan](https://green-forum.ec.europa.eu/news/2025-2030-working-plan-2025-07-11_en) 16 Apr 2025; textile DPPs effectively [late 2028–2029](https://passportcraft.com/insights/dpp-timeline-2026-2030-every-deadline) |
| [EU Battery Regulation](https://eur-lex.europa.eu/EN/legal-content/summary/sustainability-rules-for-batteries-and-waste-batteries.html) | Battery passport via QR for EV/industrial batteries | 18 Feb 2027 |
| [PPWR](https://www.fieldfisher.com/en/insights/new-eu-packaging-and-packaging-waste-rules-10-key-things-every-global-business-should-know) | Harmonized material/sorting labels; reusable packaging info via QR | Applies 12 Aug 2026; labels from 12 Aug 2028; reuse QR from 12 Feb 2029 |

Wine is the live precedent, and it carries a warning every marketer should read twice: the e-label content must be strictly factual — **no marketing content and no user tracking are permitted behind the compliance QR** ([Scantrust's implementation guide](https://www.scantrust.com/how-to-qr-codes-elabel-eu-wine-labelling-law/) covers the details). Energy value and allergens stay on the physical label.

So the naive plan — one QR that opens a brand page with the compliance data somewhere below the hero video — is illegal in the first category where e-labeling went live. You need an architecture that separates audiences. For the full regulatory picture, see [regulations driving 2D barcodes](/gs1-digital-link/regulations-driving-2d-barcodes).

The alternative — printing separate codes for compliance, marketing, and recycling — fails on a different constraint: pack real estate. Labels are already crowded, and every additional code competes with mandatory copy, brand design, and the legacy barcode. The economics push hard toward one code that can serve every audience, which is precisely the problem the next section solves.

## One code, three audiences: linkType resolution

This is the problem [GS1 Digital Link](/gs1-digital-link/what-is-gs1-digital-link) was designed for. The printed QR carries an identifier, not a destination. A GS1-conformant resolver reads the request's `linkType` and redirects each audience to its own resource: the consumer gets the product story, the regulator gets structured compliance data, the recycler gets sorting instructions — all from the same printed code. The DPP's data carrier requirement (QR or RFID) points the same way, and GS1 Digital Link is [the most mature standard](https://www.avelero.com/updates/gs1-digital-link-digital-product-passport/) meeting ESPR's "internationally recognised standards" requirement — the DPP's unique product identifier maps naturally onto a GTIN plus serial.

> "That is the beauty of the new GS1 Digital Link, it blurs the line between off and online information."
>
> — Frits van den Bos, Innovation Manager, GS1 Netherlands, via [Kezzler](https://kezzler.com/news/dutch-company-to-implement-the-new-gs1-digital-link-standard/)

Practically, this means your compliance destination stays clean and factual — satisfying the wine-style rules — while your sustainability story lives at a separate link type behind the same code. How resolvers do this is covered in [GS1 resolvers explained](/gs1-digital-link/gs1-resolvers-explained).

## MOWI: batch-level storytelling, proven at scale

The pioneer case predates the regulations. MOWI, the world's leading Atlantic salmon producer, deployed GS1 Digital Link codes that resolve to batch-level traceability — where this fish came from, when, and how it was raised.

> "We had the chance to deploy the first mass-scale implementation of GS1 Digital Link with MOWI, the leading provider of Atlantic salmon."
>
> — Dominique Guinard, co-founder/CTO of EVRYTHNG and co-chair of the GS1 Digital Link standard, via [Medium](https://domguinard.medium.com/upgrading-the-barcode-to-the-web-gs1-digital-link-turns-five-379382d59cee)

The mechanism matters more than the species: because the code carries the batch identifier (Application Identifier 10) alongside the GTIN, the landing page isn't generic brand copy — it's the record for the unit in the shopper's hand. That's the difference between claiming provenance and demonstrating it. FrieslandCampina ran the same play for baby formula with serialized codes, billed in 2020 as the world's largest Digital Link deployment — a category where parental trust is the entire brand.

## Verification is the same infrastructure

Anti-counterfeiting is now a top driver of connected packaging — cited by 52.1% of brands in [Appetite Creative's 2026 survey](https://appetitecreative.com/industry-confidence-in-connected-packaging-reaches-new-high-of-92-3-in-latest-survey/). That's not a separate project from transparency; it's the same one. A serialized code that can show "this batch, this origin" can equally show "this serial is genuine and was sold in this market." Shoppers verifying sustainability claims and brands verifying authenticity run on identical rails: unique identifiers resolving to unit-level data.

For premium categories — spirits, supplements, cosmetics — that dual use is often what gets the business case over the line: the marketing team funds the storytelling, the brand-protection team funds the serialization.

## The anti-greenwashing rule: claims resolve to data

Sustainability copy earns skepticism by default. The way out is structural, not rhetorical: every claim on the landing page should resolve to data specific to the scanned unit.

- **"Sustainably sourced"** → the batch record: origin, date, certification for AI 10 of this pack.
- **"Recyclable packaging"** → the actual sorting instructions for the shopper's market (which PPWR will require via QR for reusable packaging from 2029 anyway).
- **"Low carbon"** → the product's footprint figure, in the same format the DPP will mandate: material composition, carbon footprint and LCA data, repairability, end-of-life instructions are all [required DPP fields](https://myproductpassport.eu/blog/digital-product-passport-data-requirements).

The discipline pays twice. It converts skeptical scanners — the 68% who came to check, not to be marketed to. And it means the content work you do now becomes your DPP data set later, instead of a parallel compliance project. Getting batch data into the URI is a syntax exercise; see the [Application Identifiers guide](/gs1-digital-link/application-identifiers-guide).

## Bottom line

Transparency is where shopper intent and regulation point the same direction. Most pack scanners are checking ingredients, 57% of consumers are more likely to buy after a good connected-pack experience, and the EU is progressively making the transparency scan mandatory — wine since 2023, batteries in 2027, textiles by decade's end. The wine rules also set the trap: no marketing behind the compliance QR. GS1 Digital Link with linkType resolution is the architecture that avoids it — one printed code, with the consumer story, regulator data, and recycler instructions each resolving to their own destination. And the storytelling rule that survives both regulators and skeptics is the same one MOWI proved at scale: don't make claims. Resolve them to the batch.
