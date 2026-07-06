---
title: "Your Pack Is Printed. Your QR Strategy Isn't Frozen."
description: "GS1 Digital Link puts identity in the code and experience on the server — change QR destinations, campaigns, and audiences without reprinting a single pack."
category: measurement
order: 53
updated: "2026-07-06"
takeaways:
  - "A GS1 Digital Link QR code encodes identity (GTIN, batch, serial) while the experience is resolved server-side, so destinations can change any time without touching the printed pack."
  - "The economics are one-sided: changing a resolver link is a configuration edit, while changing a printed code means new artwork, plate changes, and press time across every SKU and market."
  - "One printed code can carry an entire campaign calendar — launch content, promotions, seasonal pushes, and recall readiness — by re-pointing the resolver at each phase."
  - "The most common QR failure in the field is the dead link: codes pointing at destinations that no longer exist, which a resolver-based architecture and a review cadence prevent."
  - "Internal misalignment, not technology, is the top adoption blocker — connected packaging governance needs a named owner spanning brand and packaging teams."
faq:
  - q: "Can I change where a printed GS1 QR code points?"
    a: "Yes — that is the core design of GS1 Digital Link. The code contains identifiers (GTIN, optionally batch and serial) expressed as a web URI. When scanned, a resolver you control decides where to send the shopper. Changing the destination is a server-side edit; the printed code never changes. This is the practical difference between a static marketing QR and a resolver-backed GS1 QR."
  - q: "What is linkType and why should a marketer care?"
    a: "linkType is how a GS1-conformant resolver serves different audiences from one code. The same scan can resolve to a product information page for consumers, compliance data for regulators, or recycling instructions for sorters, depending on the link type requested. For marketers it means one printed code can serve promotion, transparency, and regulation simultaneously — without cluttering the pack with multiple codes."
  - q: "Do I need to reprint packaging to launch a new QR campaign?"
    a: "Not if identity and experience are separated. With a resolver-backed GS1 Digital Link code, a new campaign is a destination change — often per SKU, batch, or market — made in minutes. Reprinting only becomes necessary if the code itself must change, which is exactly the situation the architecture is designed to avoid. Static codes with hard-coded campaign URLs force a reprint or a dead link at every campaign transition."
  - q: "Who should own QR destination governance?"
    a: "Name a single owner with a standing cadence. Appetite Creative's industry survey found the biggest connected-packaging blocker is internal teams not aligning on strategy or communications — packaging owns the artwork, brand owns the campaign, and the destination falls between them. A quarterly destination review covering every live GTIN, plus a handoff rule for campaign end dates, prevents the dead-link failure mode."
  - q: "Can the same QR code serve both compliance and marketing content?"
    a: "Yes, with a constraint worth studying. EU wine e-label rules (in force since December 2023) require the compliance view to stay strictly factual — no marketing content and no user tracking behind the compliance function. linkType-based resolution handles this: the regulated view stays factual while consumer-facing link types carry campaign content. Treat the wine rules as a preview of how Digital Product Passport governance will work."
---

Most marketing assets can be edited after they ship. Packaging is the exception — once a million units leave the plant, the artwork is frozen for the life of the stock. GS1 Digital Link breaks that constraint for the QR code: the pack carries permanent identity, and everything the shopper experiences after the scan stays editable forever.

## Identity in the code, experience on the server

A GS1 Digital Link QR encodes *who the product is*, not *where the shopper goes*. The URI carries your GTIN — optionally with batch and serial numbers — in a standardized web address. When a phone scans it, a resolver — server infrastructure you control — decides in real time where that scan lands. [GS1-conformant resolvers](/gs1-digital-link/gs1-resolvers-explained) can even route by `linkType`: the same code resolving to consumer content, regulatory data, or recycling instructions depending on who is asking.

That separation is the entire marketing advantage. A conventional marketing QR hard-codes a campaign URL into ink; when the campaign ends, the code is a liability. A Digital Link code hard-codes only identity, which never expires.

> "The main difference really is with a dynamic QR code, you can modify what is delivered when the consumer scans that QR code at any time."
>
> — Ravi Pratap Maddimsetty, CTO, Uniqode, via [FoodNavigator-USA](https://www.foodnavigator-usa.com/Article/2025/08/11/why-cpg-brands-are-rethinking-connected-packaging-strategy/)

## The economics: reprint versus resolver edit

Put the two change paths side by side:

| | Static QR (URL in ink) | GS1 Digital Link + resolver |
|---|---|---|
| Change a destination | New artwork, plate changes, press time, stock write-off or sell-through wait | Server-side configuration edit |
| Scope of change | Every SKU × every market × every pack format | Per GTIN, batch, region, or link type — instantly |
| Time to live | Weeks to months (artwork through distribution) | Minutes |
| Risk when campaign ends | Dead link on live stock | Re-point to evergreen content |

Packaging changes are among the most expensive, slowest edits in CPG — internal costs (artwork updates, approvals, retailer verification) dominate even before press time. A resolver edit costs effectively nothing and applies retroactively to every unit already on shelf, in transit, and in pantries. That retroactivity is the point most business cases miss: a static-code brand can only change the experience for *future* production runs, while a resolver-backed brand changes it for every unit ever printed with that GTIN.

Whether you run that resolver yourself or through a vendor is a separate decision — see [build vs buy for GS1 resolvers](/gs1-digital-link/build-vs-buy-gs1-resolver) — but either way, resolve through a brand-owned domain. [Digimarc's RFP guidance](https://www.digimarc.com/blog/ready-2d-codes-and-gs1-digital-link-5-key-considerations-your-rfp) is blunt about it: your Digital Link web addresses should use your company's domain, not a service provider's. A brand-owned subdomain lets you re-point DNS to a new vendor without reprinting packaging; a vendor's domain in the ink is packaging-level lock-in.

## One code, a whole campaign calendar

Because the destination is a setting, a single printed code can carry the product's entire lifecycle:

- **Launch:** resolve to product story, usage content, and reviews.
- **Promotion windows:** re-point to the scan-and-win or offer page for the promo period, then back to evergreen — no dead sweepstakes pages in March for a contest that ended in January.
- **Seasonal:** holiday recipes in December, grilling content in June, from the same pack printed in April.
- **Recall readiness:** because the URI can carry batch data, affected lots can resolve to recall instructions while unaffected stock keeps its normal experience — see [product recalls and crisis management](/gs1-digital-link/product-recalls-crisis-management).

The pack becomes a permanent media channel whose programming you schedule, rather than a one-shot ad frozen at print time.

## Test destinations like you test ads

Editable destinations make the pack A/B-testable. Split resolution by the dimensions already in the code:

- **Per SKU:** does the protein bar audience respond to recipes or to loyalty enrollment?
- **Per batch:** stagger a destination change across production lots and compare engagement — batch-level splits double as supply chain telemetry.
- **Per region:** route markets to localized experiences and compare conversion, using scan geography as the assignment mechanism.

Measure the variants with the same discipline you would apply to paid media — the KPI hierarchy in [QR scan analytics](/gs1-digital-link/qr-scan-analytics-kpis) applies unchanged. No other CPG medium lets you run controlled experiments on packaging that already shipped.

## The dead-link epidemic is the anti-pattern

What happens when brands *don't* separate identity from experience? The most common failure in the field, according to Uniqode's CTO:

> "They sometimes send a QR code to a destination that doesn't exist anymore."
>
> — Ravi Pratap Maddimsetty, CTO, Uniqode, via [FoodNavigator-USA](https://www.foodnavigator-usa.com/Article/2025/08/11/why-cpg-brands-are-rethinking-connected-packaging-strategy/)

A printed pack outlives every campaign, every microsite contract, and often every agency relationship. Codes pointing at expired campaign pages train shoppers that scanning your brand is a waste of time — the inverse of the trust a scan is supposed to build. The resolver architecture makes dead links preventable; governance makes prevention actually happen.

## Governance: the destination needs an owner

The blocker here is organizational, not technical. From Appetite Creative's Global Connected Packaging Survey:

> "The biggest challenge to connected packaging adoption is internal teams not aligning on their strategy or communications."
>
> — Jenny Stanley, Managing Director, Appetite Creative, via [Packaging Insights](https://www.packaginginsights.com/news/appetite-creative-survey-industry-confidence-connected-packaging-2025.html)

The confidence to invest exists — [92.3% of surveyed brands](https://appetitecreative.com/industry-confidence-in-connected-packaging-reaches-new-high-of-92-3-in-latest-survey/) now call connected packaging increasingly important, and 81.2% have adopted it — but ownership hasn't caught up. Packaging teams own artwork; brand teams own campaigns; the resolver sits between them and defaults to nobody. A minimum viable governance model:

1. **A named destination owner** per brand or portfolio, with resolver access.
2. **A quarterly destination review:** every live GTIN's resolution checked against current campaigns — no link older than its campaign.
3. **Campaign end-date handoffs:** every promo destination has a scheduled successor before it launches.
4. **A change log** shared between brand and packaging, so artwork decisions and destination decisions stop happening in separate rooms.

## The wine e-label constraint: a governance preview

Regulation adds a hard edge to governance. Since 8 December 2023, [EU wine rules](https://agriculture.ec.europa.eu/media/news/new-rules-wine-labelling-enter-application-2023-12-07_en) require nutrition and ingredient information, deliverable via an e-label QR — but the compliance content must stay strictly factual, with [no marketing content and no user tracking](https://www.scantrust.com/how-to-qr-codes-elabel-eu-wine-labelling-law/) behind the compliance function.

That is exactly the situation linkType-based resolution exists for: the regulated view stays factual and stable, while consumer link types carry campaign content that iterates freely. Your governance model must enforce the boundary — marketers edit the marketing views, and the compliance view changes only through regulatory review. With Digital Product Passports arriving across EU categories on a rolling timetable — battery passports become mandatory in February 2027, textile DPPs follow around 2028–2029 — the wine rules are a dress rehearsal for discipline every CPG category will eventually need.

## Bottom line

The QR code is the only element of your printed pack that isn't actually frozen at the press. GS1 Digital Link puts permanent identity in the ink and keeps the experience server-side, so campaigns rotate, tests run per SKU and batch, recalls target specific lots, and compliance views stay walled off from marketing — all without reprinting a unit. The technology is a configuration edit; the hard part is governance. Name a destination owner, review quarterly, and never let a shopper scan their way to a page that no longer exists.
