---
title: "Pack-Based Loyalty: Turning Every Unit Into a Retention Channel"
description: "Why pack QR codes are CPG's best route to first-party data, with real loyalty conversion numbers, serialized-code mechanics, and the design rules that work."
category: use-cases
order: 42
updated: "2026-07-06"
takeaways:
  - "Loyalty is the top value driver brands cite for connected packaging, named by 66.7% of respondents in Appetite Creative's 2025 survey, ahead of direct communication at 59.1%."
  - "Serialized GS1 Digital Link codes with a unique serial number per pack (AI 21) enable one-scan-one-entry loyalty without receipt uploads — the single biggest friction removal in CPG loyalty."
  - "Flowcode reports Love Corn converted 62% of scanners into its CRM, adding 27,000 new customers, and Waterpik converted 76% of engagements — vendor-reported figures, but directionally striking."
  - "61% of shoppers say they have scanned a product QR code after purchase, which is exactly the moment a loyalty program needs to own."
  - "The most common pack-QR failure is a destination that no longer exists; dynamic destinations behind a resolver keep years-old packs pointing somewhere useful."
faq:
  - q: "Why do CPG brands struggle to collect first-party data?"
    a: "Because retailers own the transaction. A CPG brand selling through grocery and mass channels never learns who bought its product — it gets aggregate panel data, weeks later, describing demographics rather than people. Unlike DTC brands, there is no email capture at checkout. The pack itself is the only brand-owned asset guaranteed to reach every single buyer's hands."
  - q: "How do serialized QR codes improve loyalty programs?"
    a: "A serialized GS1 Digital Link code carries a unique serial number (Application Identifier 21) per pack, so each unit can be redeemed for points exactly once. That replaces receipt-upload validation — photographing a receipt, waiting for OCR approval — with a single scan. It also gives fraud control: duplicate or out-of-region serials are rejected automatically at the resolver."
  - q: "What loyalty results have CPG brands reported from pack QR codes?"
    a: "Flowcode's case studies report Love Corn converting 62% of scanners into CRM contacts (27,000 new customers) and Waterpik converting 76% of engagements, five times its goal. These are vendor-reported numbers and should be treated as best-case, but they show post-purchase scanners are unusually high intent — these are verified buyers, not passersby."
  - q: "Do I need GS1 Digital Link for pack-based loyalty, or will any QR code work?"
    a: "Any dynamic QR can run a loyalty pilot. But a GS1 Digital Link QR carries the GTIN plus batch and serial data in a standard structure, so the same code works at retail point of sale as Sunrise 2027 arrives, feeds your loyalty engine, and gives you per-batch fraud control. A plain marketing QR does only one of those jobs and will eventually share pack space with a second code."
  - q: "What design principles make a pack loyalty flow convert?"
    a: "Three rules recur in the data. Reward immediately — points, a coupon, or entry confirmed on the first screen, since Tetra Pak measured scan-to-entry at just over two minutes. Ask for the minimum — email or phone, nothing else on first contact. And keep destinations dynamic — packs live in pantries for months, so the URL printed today must be re-pointable for years."
---

Your retailer knows who bought your product. You don't. That asymmetry defines CPG marketing: brands that ship millions of units learn about their buyers through aggregate panel data, weeks after the fact, while the retailer owns every receipt, every loyalty card, every email. The one asset the retailer can't intercept is the pack itself — and it's in the buyer's hand at home, after purchase, at the exact moment a retention relationship can start.

This article covers how pack QR codes become a loyalty and retention channel, what conversion numbers brands actually report, and why serialized GS1 Digital Link codes change the mechanics.

## CPG's first-party data problem

Direct-to-consumer brands get a customer record with every sale. CPG brands selling through grocery, mass, and convenience get nothing of the kind: syndicated panel data describes household segments, not people, and arrives too late to act on. You cannot email a segment. You cannot win back a household index.

Meanwhile every unit you ship carries brand-owned real estate that reaches 100% of buyers. That's the asymmetry the connected-packaging industry is built on.

> "CPG companies should really leverage the real estate that they have on their own products and use that to establish a direct connection with their customers."
>
> — Ravi Pratap Maddimsetty, CTO, Uniqode, via [FoodNavigator-USA](https://www.foodnavigator-usa.com/Article/2025/08/11/why-cpg-brands-are-rethinking-connected-packaging-strategy/)

The behavioral precondition is already met: 61% of shoppers say they've scanned a QR code on a product after purchase (1WorldSync 2024, via [Bitly](https://bitly.com/blog/qr-code-statistics/)), and a GS1 US 2024 Pulse Survey found 79% of consumers are more likely to purchase products with a scannable code. Post-purchase is the highest-value scan there is — every scanner is a verified buyer.

## Loyalty is why brands are investing

When Appetite Creative asked brands what value they expect from connected packaging, loyalty came first — and by a margin:

| Value driver (2025 survey) | Share of respondents |
|---|---|
| Customer loyalty | 66.7% |
| Direct consumer communication | 59.1% |
| Sustainability / recycling information | 51.9% |
| Actionable data | 50.6% |
| Supply chain insight | 39.8% |

Source: [Appetite Creative Global Connected Packaging Survey 2025](https://www.packaginginsights.com/news/appetite-creative-survey-industry-confidence-connected-packaging-2025.html), via Packaging Insights.

The logic is straightforward: paid media rents attention; the pack already has it. A loyalty loop on pack converts a one-time transaction into an identified, contactable relationship — which is the entire game in categories where switching costs are zero.

## The receipt-upload problem, and how serialization kills it

Most CPG loyalty programs die at proof of purchase. Without a POS integration, the standard workaround is receipt upload: photograph the receipt, submit it, wait for OCR or a human to validate it, then get points. Every step sheds participants.

Serialized codes remove the entire chain. When each pack carries a [GS1 Digital Link](/gs1-digital-link/what-is-gs1-digital-link) URI with a unique serial number — Application Identifier 21, alongside the GTIN and batch — the pack itself is the proof of purchase. One scan, one entry, validated instantly because that exact serial exists in your system and has never been redeemed. (See our [Application Identifiers guide](/gs1-digital-link/application-identifiers-guide) for how AI 21 and AI 10 fit into the URI.)

Serialization also gives you fraud control that receipt programs can't match: a serial that's already been claimed, was never manufactured, or belongs to a batch shipped to a different region gets rejected at the resolver. Promotion abuse — the historical reason CPG loyalty budgets get cut — becomes a database constraint.

The trade-off is print: serialized codes require digital or hybrid printing rather than static flexo plates, which is a real cost line to model before committing.

## The numbers brands report

The most-cited loyalty conversion figures come from [Flowcode's CPG case studies](https://www.flowcode.com/blog/case-study-cpg-customer-acquisition) — vendor-reported, so treat them as best-case rather than baseline:

- **Love Corn:** 62% of scanners converted into the brand's CRM, adding 27,000 new customers.
- **Waterpik:** 76% of engagements converted — five times the program's goal.
- **NFL Shop:** $250 in revenue per connection.

Even discounted heavily, the direction is credible for a structural reason: a post-purchase pack scanner has self-selected twice — they bought the product and then chose to engage with it. Compare that with the 2–5% click-through of display advertising and the value of the channel is obvious. For how these campaigns perform at the scan-rate level, see [connected packaging that gets scanned](/gs1-digital-link/connected-packaging-experiences).

## Design principles that decide conversion

**Reward immediately.** Tetra Pak measured 2 minutes 13 seconds from scan to competition entry in its connected-package campaigns. That's your budget. Points credited, coupon issued, or entry confirmed on the first screen — anything slower leaks buyers you already won.

**Ask for the minimum.** Email or phone number. Every additional field on first contact is a tax on a relationship that hasn't started yet. Enrich the profile later, across repeat scans.

**Keep destinations dynamic.** Packs outlive campaigns. A unit printed today may be scanned from a pantry in eighteen months, and the most common connected-packaging failure is exactly this:

> "They sometimes send a QR code to a destination that doesn't exist anymore."
>
> — Ravi Pratap Maddimsetty, CTO, Uniqode, via [FoodNavigator-USA](https://www.foodnavigator-usa.com/Article/2025/08/11/why-cpg-brands-are-rethinking-connected-packaging-strategy/)

Dynamic destinations — a resolver you control between the printed URI and the live experience — mean the printed code never goes stale; you re-point it as programs change. We cover the mechanics in [iterating QR destinations after print](/gs1-digital-link/iterating-qr-destinations-after-print).

**Measure like a channel.** The same dynamic layer gives you the scan analytics that panel data never will:

> "With dynamic QR codes, you can see how many folks scanned it. Did you get 25, did you get 2,000, did you get 250,000?"
>
> — Ravi Pratap Maddimsetty, CTO, Uniqode, via [FoodNavigator-USA](https://www.foodnavigator-usa.com/Article/2025/08/11/why-cpg-brands-are-rethinking-connected-packaging-strategy/)

Scan volume by SKU, batch, region, and time is first-party behavioral data straight from shelves you otherwise can't see into.

## Why the GS1 Digital Link angle matters

You could run everything above on a plain dynamic QR from any generator. Three reasons to build it on GS1 Digital Link instead:

**One code, every function.** A GS1 Digital Link QR carries the GTIN in a standard structure, so the same code that runs your loyalty program can be scanned at retail point of sale as Sunrise 2027 rolls out. A plain marketing QR will eventually compete for pack space with a second, compliant code — and pack real estate is already contested.

**Batch and serial are native.** AI 10 (batch) and AI 21 (serial) are part of the URI syntax, not a custom scheme you invent. Your loyalty engine, your traceability records, and your recall process all read the same identifiers.

**Fraud control at the promotion level.** Because serials resolve through infrastructure you control, you decide per-serial and per-batch what a scan is worth — full points for first redemption, a polite "already claimed" for duplicates, and a flag for serial ranges that never left the warehouse.

One practical warning: run the code through your own subdomain (id.yourbrand.com pattern) so you can change vendors without reprinting packaging. The loyalty program is a campaign; the printed code is a five-year commitment.

## Bottom line

CPG brands don't lack reach — they lack relationships, because retailers own the transaction. The pack is the one brand-owned touchpoint guaranteed to reach every buyer after purchase, and 61% of shoppers already scan post-purchase. Loyalty is the top reason brands invest in connected packaging (66.7%), serialized codes remove the receipt-upload friction that kills most programs, and reported conversions — 62% and 76% in vendor case studies — reflect the simple fact that pack scanners are verified buyers. Build it on GS1 Digital Link so one code serves loyalty, checkout, and traceability; keep the destination dynamic so it outlives the campaign; and treat every unit you ship as owned media, because it is.
