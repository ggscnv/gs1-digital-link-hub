---
title: "Recalls With GS1 Digital Link: Blanket Panic to Batch Precision"
description: "How batch-level GS1 Digital Link QR codes turn recalls from all-or-nothing brand damage into precise pack-by-pack answers you control after printing."
category: use-cases
order: 44
updated: "2026-07-06"
takeaways:
  - "Without batch-level identification on pack, a recall is all-or-nothing: every unit of the product becomes suspect, and the brand absorbs damage far beyond the affected production run."
  - "With the batch number (AI 10) encoded in a GS1 Digital Link QR, the same code on every pack can tell each shopper whether their specific unit is affected."
  - "A GS1-conformant resolver should fall back gracefully — serial-level answer if available, then batch, then product — so no scan ever dead-ends during a crisis."
  - "FSMA 204 requires traceability records (KDEs and CTEs) for foods on the Food Traceability List, with the compliance date extended to July 20, 2028."
  - "Because dynamic destinations are re-pointable after printing, the pack becomes a crisis-communication channel you still control years after the unit shipped."
faq:
  - q: "How does a GS1 Digital Link QR code help during a product recall?"
    a: "Because the code carries the batch number (Application Identifier 10) in its URI, a resolver can answer per pack: scans from affected batches route to recall instructions and remedy steps, while scans from unaffected batches see a clear 'your unit is not affected' message. Without batch data on pack, every unit is suspect and your only message is a blanket warning."
  - q: "What is FSMA 204 and when does it take effect?"
    a: "FSMA Section 204 is the US FDA's food traceability rule. It requires companies handling foods on the Food Traceability List to keep Key Data Elements for Critical Tracking Events, so contaminated product can be traced in days rather than weeks. The original January 2026 compliance date was extended 30 months to July 20, 2028 — time brands should use to put batch identification on pack, not to defer it."
  - q: "Can I change where a printed QR code points during a crisis?"
    a: "Yes — if the code resolves through infrastructure you control. A GS1 Digital Link QR points at a resolver, and the resolver decides the destination at scan time, so you can switch affected batches to a recall page within minutes of a decision, years after printing. A static URL printed on pack cannot do this, and a dead or stale destination during a recall is the worst possible outcome."
  - q: "What should be in a recall playbook for connected packaging?"
    a: "Four things, prepared before you need them: recall page templates with batch lookup, remedy instructions, and contact routes; a documented, rehearsed resolver-switch procedure with named owners; a resolver fallback hierarchy so serial, batch, and product-level scans all resolve sensibly; and scan-analytics monitoring, since an unusual spike of scans on one batch can be your earliest signal that something is wrong."
  - q: "Does handling a recall well actually protect the brand?"
    a: "The evidence points that way. Consumers reward brands that connect and communicate through packaging — Blue Bite found 57% are more likely to buy after a positive connected-pack interaction. A recall handled with per-pack precision — 'scan to check your unit' instead of 'discard everything' — demonstrates control and honesty at the exact moment shoppers are deciding whether to trust you again."
---

A recall without batch-level identification is an all-or-nothing event. You can't tell a shopper whether their unit is affected, so you have to treat every unit as affected: blanket press releases, cleared shelves, and a brand association with danger that outlasts the incident by years. The production run that caused the problem might be 2% of inventory; the damage is priced across 100%.

Batch-level GS1 Digital Link codes change the math. The same QR that runs your marketing can tell each shopper, individually, whether the pack in their hand is the one to worry about.

## The recall math without batch precision

When the only identifier on pack is a product-level barcode, a recall has exactly one resolution: the product. Every message you send — media statement, retailer notice, social post — necessarily says "if you bought this product, take action." Shoppers who bought unaffected units throw them away, demand refunds, or quietly switch brands. Retailers pull entire SKUs. Your customer-service lines absorb the uncertainty you couldn't resolve on pack.

The waste is symmetrical: over-recalling destroys good product and margin, while the blunt messaging under-protects the people actually holding affected units, who have no way to confirm they're the ones at risk.

## Batch in the code changes the question

A GS1 Digital Link URI carries structured identifiers, not just a web address: the GTIN, and optionally the batch/lot number (Application Identifier 10) and serial number (AI 21) as path segments — `/01/{gtin}/10/{batch}` in the URI. (The syntax and ordering rules are covered in our [Application Identifiers guide](/gs1-digital-link/application-identifiers-guide).)

That single addition — batch in the code — flips the recall question from "is this product recalled?" to "is this unit recalled?" The resolver reads the batch from the scanned URI and answers per pack:

| Scan | Resolver response |
|---|---|
| Affected batch | Recall notice: stop using, remedy steps, refund route |
| Unaffected batch | "Your unit is not affected" — with the batch shown for confidence |
| No batch in code (older stock) | Product-level advisory with a manual batch-lookup form |

The shopper gets certainty from the object in their hand. You get to scope the crisis to the units that caused it.

## Fallback: serial → batch → product

A common implementation failure is a resolver that only knows one level of the hierarchy — teams point GS1-syntax URIs at static pages with no fallback logic, so a serialized scan dead-ends when no serial-level content exists. A conformant setup resolves at the most specific level it has content for and falls back gracefully: serial-level answer if you serialize, batch-level otherwise, product-level as the floor. During a recall, that hierarchy is the difference between every scan getting an answer and some scans getting a 404 at the worst possible moment.

This is a resolver-architecture decision, made long before any crisis — see [GS1 resolvers explained](/gs1-digital-link/gs1-resolvers-explained) for how the linkset and fallback logic work. One warning from the open-source world: an upgrade to GS1's community resolver once broke production links by returning raw linkset JSON instead of redirecting. Whatever infrastructure you choose, every printed code depends on it staying correct — test upgrades against live URIs.

## FSMA 204 sets the traceability floor

In the US, batch-level traceability is becoming a legal requirement for much of the food industry. FSMA Section 204 requires companies handling foods on the FDA's Food Traceability List to keep Key Data Elements (KDEs) for Critical Tracking Events (CTEs) — receiving, transforming, shipping — so the FDA can trace contaminated product in days instead of weeks. The original January 2026 compliance date was [extended 30 months to July 20, 2028](https://www.federalregister.gov/documents/2025/08/07/2025-14967/requirements-for-additional-traceability-records-for-certain-foods-compliance-date-extension).

The strategic read: you will be capturing batch-level data internally anyway. Extending it the last inch — into the code printed on pack — is what converts a compliance cost into a consumer-facing recall capability. Brands that treat the 2028 extension as breathing room to defer will do the internal work twice.

## The pack becomes a channel you control after printing

A printed static URL is frozen at print time. A GS1 Digital Link QR resolving through your own infrastructure is not — the destination is decided at scan time, which means you can change it years after the unit shipped.

> "The main difference really is with a dynamic QR code, you can modify what is delivered when the consumer scans that QR code at any time."
>
> — Ravi Pratap Maddimsetty, CTO, Uniqode, via [FoodNavigator-USA](https://www.foodnavigator-usa.com/Article/2025/08/11/why-cpg-brands-are-rethinking-connected-packaging-strategy/)

In a crisis, that means the recall notice goes live behind every affected pack within minutes of the decision — no press-release lag, no dependence on whether the shopper saw the news. And in normal times it protects you from the most common connected-packaging failure:

> "They sometimes send a QR code to a destination that doesn't exist anymore."
>
> — Ravi Pratap Maddimsetty, CTO, Uniqode, via [FoodNavigator-USA](https://www.foodnavigator-usa.com/Article/2025/08/11/why-cpg-brands-are-rethinking-connected-packaging-strategy/)

A dead link on a normal day costs an engagement. A dead link during a recall — a frightened shopper scanning the pack and getting a 404 — is a trust incident layered on a safety incident. Keeping destinations alive and re-pointable is covered in [iterating QR destinations after print](/gs1-digital-link/iterating-qr-destinations-after-print).

## The recall playbook

Build these four assets before you need them:

**1. Pre-built recall page templates.** A batch-checked "you are affected" page (stop-use instruction, remedy, refund route, contact) and a "you are not affected" page that shows the scanned batch so the reassurance is credible. Mobile-first, plain language, translated for every market the batch shipped to.

**2. A rehearsed resolver-switch procedure.** Document who can re-point destinations, how the change is authorized, and how fast it executes — then rehearse it like a fire drill. A capability that takes three days of internal escalation isn't a crisis capability.

**3. The fallback hierarchy, verified.** Confirm that serial, batch, and product-level scans all resolve sensibly today, so nothing dead-ends when traffic spikes.

**4. Scan analytics as early warning.** Batch-level scan data has a second use: anomaly detection. If one batch suddenly generates several times its baseline scan volume, shoppers may be checking something — an off smell, a strange texture — before a single complaint reaches you. Which metrics to watch is covered in [QR scan analytics and KPIs](/gs1-digital-link/qr-scan-analytics-kpis).

## The trust upside

Handled with batch precision, a recall can demonstrate exactly the qualities shoppers doubt in a crisis: control, honesty, and speed. "Scan your pack to check" is a fundamentally different message from "discard everything" — it treats the shopper as someone owed a specific answer, and it shows the brand knows precisely where its problem is.

The behavioral evidence supports the investment: [Blue Bite](https://www.prnewswire.com/news-releases/blue-bite-2022-connected-products-us-consumer-trend-report-reveals-57-percent-of-consumers-more-likely-to-buy-from-qr-and-nfc-connected-packaging-301645493.html) found 57% of consumers are more likely to buy after connecting with a product through its packaging. A recall is the highest-stakes connected-pack interaction there is. Brands that answer it with precision convert their worst news cycle into proof they can be trusted with the shelf.

## Bottom line

Recalls are where connected packaging stops being a marketing line item and becomes risk infrastructure. Batch identification in the code (AI 10) turns an all-or-nothing brand event into a per-pack question with a per-pack answer; a resolver with serial-to-batch-to-product fallback makes sure every scan gets one; and dynamic destinations mean the pack remains a communication channel you control years after printing. FSMA 204 will force the underlying traceability discipline on food brands by July 2028 regardless — the only decision left is whether that data stops in your ERP or reaches the shopper's hand at the moment it matters most.
