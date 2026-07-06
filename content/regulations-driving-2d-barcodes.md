---
title: "The Regulations Putting QR Codes on Your Packaging"
description: "EU Digital Product Passports, battery passports, wine e-labels, PPWR and US FSMA 204 all point to QR codes on pack. The compliance timeline, by category."
category: sunrise-2027
order: 23
updated: "2026-07-06"
takeaways:
  - "The EU Ecodesign for Sustainable Products Regulation (ESPR) entered into force on 18 July 2024, establishing the Digital Product Passport as a 'digital identity card' for products, accessed via a data carrier such as a QR code."
  - "The first mandatory Digital Product Passport arrives on 18 February 2027, when EV, LMT, and industrial batteries over 2 kWh sold in the EU must carry a battery passport accessible via QR code."
  - "EU wine e-labels have been live since 8 December 2023: nutrition and ingredient information can be delivered via QR code, but no marketing content or user tracking is allowed behind the compliance QR."
  - "The EU's April 2025 ESPR working plan prioritizes textiles, furniture, mattresses, tyres, iron & steel, and aluminium, with delegated acts from 2026-2029 and requirements applying roughly 18 months after each act."
  - "US FSMA 204 food traceability compliance was extended to 20 July 2028, requiring Key Data Elements and Critical Tracking Events for foods on the Food Traceability List."
faq:
  - q: "What is a Digital Product Passport (DPP)?"
    a: "A DPP is a structured digital record — the EU calls it a 'digital identity card for products, components, and materials' — required under the EU's Ecodesign for Sustainable Products Regulation. It holds data like a unique product identifier, material composition, carbon footprint, repairability scores, and end-of-life instructions, registered in an EU registry and accessed via a data carrier on the product, typically a QR code."
  - q: "When do Digital Product Passports become mandatory?"
    a: "Batteries go first: EV, LMT, and industrial batteries over 2 kWh need a passport from 18 February 2027. For other categories, the EU adopts delegated acts per product group — indicatively iron & steel in 2026, textiles, tyres and aluminium in 2027, furniture in 2028, mattresses in 2029 — with requirements applying roughly 18 months after each act. Textile DPPs land effectively in late 2028-2029."
  - q: "Do EU wine e-label rules apply to my beverage brand?"
    a: "If you sell wine in the EU, yes — since 8 December 2023, wines must provide a nutrition declaration and ingredients list, which may be delivered digitally via a QR code e-label. Energy value and allergens must stay on the physical label. Critically, the e-label must be purely factual: no marketing content and no user tracking are allowed behind the compliance QR."
  - q: "Is Sunrise 2027 one of these regulations?"
    a: "No. Sunrise 2027 is a voluntary industry milestone for retail POS systems to scan 2D barcodes by end of 2027 — GS1-coordinated, not government-mandated. But it converges with the regulations: the same GS1 Digital Link QR that a till can scan can also resolve to DPP data, e-label content, or traceability records, which is why brands increasingly treat compliance and POS readiness as one program."
  - q: "Can one QR code serve both compliance and marketing?"
    a: "Yes, with the right architecture. A GS1 Digital Link QR resolves through a resolver that returns different destinations by linkType — a regulator or recycler view, a compliance e-label view, and a consumer marketing view — from one printed code. This matters because EU wine rules prohibit marketing behind the compliance QR, so the separation must be enforced at the resolver, not on the label."
  - q: "What does US FSMA 204 require, and by when?"
    a: "FSMA 204 requires businesses handling foods on the FDA's Food Traceability List to keep traceability records built on Key Data Elements (KDEs) captured at Critical Tracking Events (CTEs) — and to hand them to the FDA within 24 hours on request. The original January 2026 deadline was extended 30 months to 20 July 2028. It doesn't mandate a barcode, but batch-level 2D codes are the practical way to carry the data."
---

Sunrise 2027 is voluntary. These aren't. While the industry debates 2D barcodes at checkout, a stack of regulations in the EU and US is quietly making QR codes on packaging a legal requirement, category by category — and the deadlines start in months, not years.

## The regulatory stack at a glance

| Regulation | Region | Status | Key dates | Who's affected |
|---|---|---|---|---|
| Wine e-labels (EU 2021/2117) | EU | **Live** | Since 8 Dec 2023 | Wine sold in the EU |
| ESPR / Digital Product Passport | EU | In force; delegated acts pending | In force 18 Jul 2024; acts 2026–2029, apply ~18 months later | Textiles, furniture, mattresses, tyres, iron & steel, aluminium first |
| Battery Regulation (2023/1542) | EU | Adopted | Battery passports from **18 Feb 2027** | EV, LMT, industrial batteries >2 kWh |
| PPWR (2025/40) | EU | Adopted | Applies 12 Aug 2026; labels 2028; reusable-packaging QR 12 Feb 2029 | Effectively all packaged goods in the EU |
| FSMA 204 | US | Final rule; extended | Compliance by **20 Jul 2028** | Foods on the FDA Food Traceability List |

Each of these arrives at the same conclusion from a different direction: a machine-readable data carrier on the product — in practice, a QR code — linking to structured, regulated data.

## ESPR: the framework behind the Digital Product Passport

The EU's Ecodesign for Sustainable Products Regulation [entered into force on 18 July 2024](https://environment.ec.europa.eu/strategy/circular-economy/ecodesign-sustainable-products-regulation_en). Its centerpiece is the Digital Product Passport — in the Commission's words, "a digital identity card for products, components, and materials."

A DPP must carry a unique product identifier (ISO/IEC 15459-compliant — in practice a GS1 GTIN, often with a serial), manufacturer identity, material composition including substances of concern, carbon footprint, repairability scores, and end-of-life instructions, registered in an EU registry with tiered access for consumers, regulators, and recyclers. The [data carrier](https://myproductpassport.eu/blog/digital-product-passport-data-requirements) on the product or packaging: a QR code or RFID tag.

The rollout is sequenced by delegated acts. The [first working plan, adopted 16 April 2025](https://green-forum.ec.europa.eu/news/2025-2030-working-plan-2025-07-11_en), names six priority groups: textiles/apparel, furniture, mattresses, tyres, iron & steel, and aluminium. Indicative act adoption: iron & steel 2026; textiles, tyres, aluminium 2027; furniture 2028; mattresses 2029 — with [requirements applying roughly 18 months after each act](https://passportcraft.com/insights/dpp-timeline-2026-2030-every-deadline). For a textile brand, that means DPPs effectively land late 2028–2029. Food and beverage aren't in the first wave, but the framework is built to extend.

Manufacturing practitioners saw this coming before most marketers did:

> "You got to do it at some point. GS1 digital Link and EU CIRPASS. It's not a matter of 'if' but 'when'."
>
> — u/akicroz8, on [r/manufacturing](https://www.reddit.com/comments/15ttysr)

And the first *mandatory* passport is already scheduled: from [18 February 2027](https://eur-lex.europa.eu/EN/legal-content/summary/sustainability-rules-for-batteries-and-waste-batteries.html), all EV batteries, LMT batteries, and industrial batteries over 2 kWh placed on the EU market must carry a battery passport accessible via QR code, under the separate EU Battery Regulation. If you want to know how DPP enforcement, registries, and data carriers will work in practice for other categories, watch batteries — they're the production pilot for the entire regime.

## Wine e-labels: the live precedent — with a marketing catch

You don't have to speculate about compliance QRs at CPG scale; they've been on shelf since [8 December 2023](https://agriculture.ec.europa.eu/media/news/new-rules-wine-labelling-enter-application-2023-12-07_en). Wines sold in the EU must carry a nutrition declaration and ingredients list, deliverable via an e-label QR code — energy value and allergens stay on the physical label.

Two lessons for every marketer. First, scale is a solved problem: Carrefour alone has [148 million wine bottles](https://support.gs1.org/support/solutions/articles/43000743515-) carrying QR codes powered by GS1. Second — and this is the one marketing teams miss — the e-label content must be strictly factual. [No marketing content and no user tracking](https://www.scantrust.com/how-to-qr-codes-elabel-eu-wine-labelling-law/) are allowed behind the compliance QR. The regulation draws a hard line between the compliance view and the brand view, and your architecture has to respect it.

## PPWR: the packaging itself gets a QR

The Packaging and Packaging Waste Regulation (2025/40), adopted 11 February 2025, [applies from 12 August 2026](https://www.fieldfisher.com/en/insights/new-eu-packaging-and-packaging-waste-rules-10-key-things-every-global-business-should-know). From 12 August 2028, packaging needs harmonized material and sorting labels; from 12 February 2029, reusable packaging must carry its information via QR code. Where ESPR targets specific product categories, PPWR touches essentially everyone who puts packaged goods on the EU market.

## The US track: FSMA 204

The US path is traceability rather than passports. FSMA Section 204 requires businesses handling foods on the FDA's Food Traceability List to maintain records built on Key Data Elements (KDEs) captured at Critical Tracking Events (CTEs). The original January 2026 deadline was [extended 30 months to 20 July 2028](https://www.federalregister.gov/documents/2025/08/07/2025-14967/requirements-for-additional-traceability-records-for-certain-foods-compliance-date-extension). The rule doesn't mandate a barcode — but batch-level identification moving with product through the chain is, practically, a 2D barcode carrying GTIN plus lot data.

That "plus lot data" clause is where the operational cost hides. Batch and expiry in the code means the code can't be pre-printed on packaging film months in advance:

> "Packaging / boxes could not be pre printed with barcodes as this information would need to be printed at the time of filling the box / can."
>
> — u/Embarrassed-Law3498, on [r/loblawsisoutofcontrol](https://www.reddit.com/comments/1k6d6cs)

The same commenter's conclusion — "It would require an entire change to the industry as a whole." — is only slight hyperbole. Variable data means printing at fill time: inline digital or hybrid printing on the line, not static flexo plates. Budget for that shift early; it's usually the long pole in any compliance timeline. See our [packaging print guidelines](/gs1-digital-link/packaging-print-guidelines-qr) for what it takes.

## Why GS1 Digital Link is the convergence play

Look at what the stack collectively demands: an ISO-compliant unique identifier, a QR data carrier, different data views for different audiences, and batch-level granularity. You could meet each regulation with a separate code and a separate system — or with one.

A [GS1 Digital Link](/gs1-digital-link/what-is-gs1-digital-link) QR encodes your GTIN (an ISO/IEC 15459-compliant identifier, satisfying ESPR's requirement to use "internationally recognised standards") in a standard web URI that can also carry [batch, serial, and expiry data](/gs1-digital-link/gs1-digital-link-uri-syntax). One printed code then serves every audience through resolver logic: the `linkType` mechanism returns the DPP view to a regulator, the factual e-label to a consumer checking ingredients, the sorting instructions to a recycler, and — separately, in compliance with rules like the EU wine regulation — your marketing experience. How that routing works is covered in [GS1 resolvers, explained](/gs1-digital-link/gs1-resolvers-explained).

The same code is also what Sunrise 2027-ready checkouts scan. That's the convergence: one symbol, one identifier, satisfying the POS milestone and the regulatory stack simultaneously — instead of a pack cluttered with a compliance QR, a recycling QR, a promo QR, and a barcode. It's exactly how the early retail movers frame their own 2D programs:

> "As well as improving the customer experience and unlocking new supply chain value, we are testing how QR codes can help Tesco with issues including traceability, compliance, sustainability and shelf-edge communication."
>
> — Isabela De Pedro, Supply Chain Development & Change Director, Tesco, via [GS1 UK](https://www.gs1uk.org/insights/news/Tesco-in-early-trials-of-next-generation-barcodes)

## What to do now

- **Map your exposure by category and market.** Sell wine in the EU? You're already regulated. Textiles? Delegated act expected 2027, requirements ~18 months later. US food on the Traceability List? July 2028.
- **Get your identifier layer right first.** Licensed GTINs, clean product data, and a Digital Link URI structure that can carry batch data when regulations demand it.
- **Design the compliance/marketing separation now.** Resolver-based linkType routing is far cheaper to build in than to retrofit after you've printed a marketing URL as your "compliance" QR.
- **Engage packaging and co-packers on variable-data printing.** It has the longest lead time of anything on this list.

## Bottom line

Regulation, not marketing enthusiasm, is now the strongest force putting QR codes on packaging: wine e-labels are live, battery passports hit in February 2027, textile DPPs land 2028–2029, PPWR reaches nearly everyone from 2026, and FSMA 204 arrives July 2028. Each mandate wants an identifier, a data carrier, and audience-specific data — which is exactly what a GS1 Digital Link QR provides once, instead of per-regulation. Brands that build the identifier and resolver foundation now will meet each deadline with a linkType; brands that don't will meet each one with a redesign.
