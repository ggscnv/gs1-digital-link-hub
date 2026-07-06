---
title: "Will It Scan at Checkout? The Retailer Readiness Question"
description: "Woolworths, Tesco, Amazon and Carrefour prove 2D barcodes work at checkout. The real retail readiness picture, the failure modes, and how to sequence rollout."
category: sunrise-2027
order: 22
updated: "2026-07-06"
takeaways:
  - "Woolworths Australia has scanned 2D barcodes at point of sale since August 2019, reporting food-waste reductions of up to 40% and productivity gains of up to 21% on 2D-labeled fresh lines."
  - "Woolworths' POS hard-blocks the sale of expired products via the 2D barcode — frontline staff confirm the block cannot be overridden at checkout."
  - "In April 2026, Tesco became the first UK supermarket to fully replace linear barcodes with GS1-powered QR codes on an entire product range, after a two-year trial."
  - "Real checkout failure modes exist: a damaged UPC can be keyed in manually, but a GS1 Digital Link URI cannot, and multiple QR codes on one pack confuse self-checkout shoppers."
  - "Brands should dual-mark (UPC plus 2D), test with their actual retail accounts, and keep the UPC until retailer scanning coverage is confirmed."
faq:
  - q: "Can retail checkouts actually scan GS1 QR codes today?"
    a: "Some can, most can't yet. Woolworths Australia has scanned 2D codes at POS since 2019, Tesco went QR-only on a full product range in April 2026, and Carrefour handles QR-coded wine at scale. But a 2020 GS1 US study found 68.5% of retailers used laser-only scanners that cannot read 2D at all. Readiness varies enormously by retailer and region — verify with your specific accounts."
  - q: "What happens at checkout if a QR code is damaged and won't scan?"
    a: "This is a genuine unsolved failure mode. A damaged UPC can be keyed in manually because it's a short human-readable number. A GS1 Digital Link URI is a long web address a cashier can't practically type. QR error correction (7–30% redundancy) mitigates damage, but warehouse practitioners report 2D codes tolerate less abuse than 1D. Dual-marking keeps the UPC as the manual fallback."
  - q: "Should I remove the UPC once I add a GS1 QR code?"
    a: "Not until your retail coverage data says every scanner in your distribution can read 2D. Tesco removed linear barcodes only on own-brand products, in its own stores, after a two-year trial where it controlled every till. A brand selling through diverse retailers has none of that control. Dual-mark, monitor scan success by account, and treat UPC removal as a last step, not a first one."
  - q: "What results have early 2D adopters actually measured?"
    a: "Woolworths Australia, running 2D on fresh foods since August 2019, reports food waste down up to 40% and productivity up up to 21% on 2D-labeled lines, with expired items automatically blocked at the till. Tesco cites reduced food waste and better stock control as the rationale for going QR-only on its sausage range in 2026. These gains come from expiry and batch data in the code — not from the QR symbol itself."
  - q: "Do multiple QR codes on one package cause checkout problems?"
    a: "Yes, and it's already documented. Shoppers at UK self-checkouts report accidentally scanning a marketing QR instead of the barcode. If your pack carries a promo QR, a recycling QR, and a GS1 QR, cashiers and consumers can't tell them apart visually. Consolidate onto one GS1 Digital Link QR where possible, and follow placement guidance to separate any remaining codes."
  - q: "Are retailer scanners powerful enough to read dense QR codes?"
    a: "Not universally. Reading 2D codes requires camera-based imagers, and many deployed devices are older or underpowered — one practitioner bluntly notes many QR scanners are 'just underpowered Android devices.' Longer URIs make denser codes that are harder to read, so keep your Digital Link URI short and test on real POS hardware, not just phones."
---

Your GS1 QR code can be perfectly formed, beautifully printed, and fully standards-compliant — and still be useless if the scanner at aisle four is a 2015-era laser gun. The honest answer to "will it scan at checkout?" in 2026 is: at some retailers, brilliantly; at most, not yet. Here's the real readiness picture, from six years of live evidence.

## The two-speed reality

Retail 2D readiness is not a single dial moving smoothly toward 2027. It's a barbell. On one end: early movers like Woolworths Australia and Tesco with years of live 2D scanning, measurable results, and expanding programs. On the other: the long tail of retailers who, as of GS1 US's 2020 baseline study, were [68.5% laser-only](https://www.gs1us.org/industries-and-insights/by-topic/sunrise-2027) — hardware that cannot read a 2D code at any print quality.

For a brand, that means the question isn't "is retail ready?" but "are *my* retailers ready?" The early movers show what's possible. The failure modes show what to plan around.

## Woolworths: six years of 2D at the till

Woolworths Australia is the longest-running proof at scale. Its 2D pilot began in August 2019 on fresh meat and poultry; by early 2022, 2D codes were on 50% of its meat range across 1,000+ stores. The measured results, per [GS1's case study](https://www.gs1uk.org/insights/news/WoolworthsAustralia-reducing-waste-and-boosting-productivity-with-2D-barcodes): food waste down **up to 40%** and productivity up **up to 21%** on 2D-labeled lines.

The killer feature is the expiry hard-block. Because the 2D code carries the use-by date, the POS refuses to sell expired stock. Don't take GS1's word for it — take the staff's:

> "Woolies is trying to improve this by transitioning everything to those QR code barcodes, it won't let us even scan them if they're out of date."
>
> — u/Nheteps1894, Woolworths staff member, on [r/woolworths](https://www.reddit.com/comments/1chayve)

> "Can't. The system reads the QR code and automatically enters the information. Cannot be overridden."
>
> — u/markushorner, on [r/woolworths](https://www.reddit.com/comments/1ddv7mt)

That's frontline confirmation that the core promise — data in the barcode changing what happens at checkout — works in production. The same threads also show the messy edges: bakery label bugs, unofficial staff workarounds, and helpdesk escalation failures. The technology works; the change management wobbles.

## Tesco: from trial to QR-only

Tesco ran a two-year trial starting April 2025 (12 own-brand meat and produce lines, 10 suppliers), then in April 2026 became the first UK supermarket to fully replace linear barcodes with GS1-powered QR codes on an entire range — 13 own-brand sausage SKUs — with plans to extend across all products.

> "For customers, this is a tiny and almost invisible change at the checkout, but for the retail industry it's a significant step forward."
>
> — Peter Draper, Development and Change Director, Tesco, via [Retail Technology Innovation Hub](https://retailtechinnovationhub.com/home/2026/4/17/significant-step-as-tesco-bins-barcodes-and-embraces-qr-codes-on-own-brand-sausages)

Draper adds that "moving to QR codes will help us reduce food waste, improve stock control and unlock new digital benefits for our customers." His colleague framed what the trial was actually testing:

> "As well as improving the customer experience and unlocking new supply chain value, we are testing how QR codes can help Tesco with issues including traceability, compliance, sustainability and shelf-edge communication."
>
> — Isabela De Pedro, Supply Chain Development & Change Director, Tesco, via [GS1 UK](https://www.gs1uk.org/insights/news/Tesco-in-early-trials-of-next-generation-barcodes)

Note what Tesco did *not* do: strip barcodes off everything at once. Two years of trials, own-brand products only, its own tills, then one range. That's the template.

## The other early movers

| Retailer | 2D at POS since | Scope | Headline result |
|---|---|---|---|
| Woolworths (AU) | Aug 2019 | 2D on fresh lines, 1,000+ stores | Up to 40% less food waste; up to 21% productivity gain; expiry hard-block |
| Tesco (UK) | Apr 2025 trial | 13 sausage SKUs QR-only (Apr 2026), extending | First UK full-range replacement of linear barcodes |
| Carrefour (FR/EU) | Wine e-label era (2023+) | 148 million wine bottles with GS1-powered QR | Compliance QR at massive scale |
| Amazon | Ongoing | Transparency program, serialized 2D Data Matrix | Serialization as anti-counterfeit layer on Sunrise 2027 |

Amazon's angle is distinct: it joined GS1 as a Premier Solution Partner and positions [serialization as "the next layer"](https://trustworthyshopping.aboutamazon.com/preparing-gs1-sunrise-2027) on top of Sunrise 2027 — item-level 2D codes for product authenticity, not just checkout. Carrefour's [148 million QR-coded wine bottles](https://support.gs1.org/support/solutions/articles/43000743515-) prove the printing and logistics work at CPG volumes, driven by EU wine e-label rules rather than POS strategy.

## The objections worth taking seriously

Practitioner skepticism about 2D at checkout isn't ignorance — several objections are engineering facts you should design around.

**1. You can't key in a URI.** When a 1D barcode won't scan, the cashier types the 12-digit number printed under it. A GS1 Digital Link URI has no such fallback:

> "More information won't help much. When a code doesn't scan you can manually input the data with a 1D barcode. Having to input extra data will just slow the process down and frustrate customers."
>
> — u/1fromUK, on [r/technology](https://www.reddit.com/comments/1hrsdpv)

Dual-marking answers this: the UPC stays as the manual-entry fallback until scanning reliability is proven.

**2. Multiple QRs confuse humans.** A thread on r/britishproblems titled ["Accidentally scanning the QR code rather than the barcode"](https://www.reddit.com/comments/1iw9x0i) documents self-checkout shoppers scanning the wrong symbol. If your pack carries a promo QR, a recycling QR, and a GS1 QR, neither cashiers nor shoppers can tell them apart. Consolidate codes where you can — one Digital Link QR can serve [multiple destinations](/gs1-digital-link/gs1-resolvers-explained) — and separate what remains.

**3. Durability is a live debate.** QR codes carry 7–30% error correction, but field experience cuts the other way:

> "I know more than most, having maintained a shipping management systems that used barcodes and qr codes for warehouse tracking and routing. Im that one contract barcodes were much more trustworthy. It didn't take much damage to ruin a qr code." [sic]
>
> — u/riplikash, software engineer with warehouse systems experience, on [r/technology](https://www.reddit.com/comments/1hrsdpv)

Whichever side wins in your category, the mitigation is the same: rigorous print quality verification on your actual substrate, covered in our [packaging print guidelines](/gs1-digital-link/packaging-print-guidelines-qr).

**4. Scanner hardware is uneven.** Beyond the laser-scanner installed base, even 2D-capable devices vary widely — as one practitioner put it, "Do you know how many QR scanners are just underpowered Android devices..?" (u/Omni__Owl, same r/technology thread). Shorter URIs make less dense, more forgiving codes. Test on real POS hardware; phone-scannability proves nothing about the till.

## What this means for your rollout sequence

1. **Dual-mark from day one.** UPC plus GS1 QR, side by side, per GS1 guidance. This costs label space, not risk.
2. **Map your retailer coverage.** Ask each major account: can your front-end scanners read 2D today? What's your upgrade timeline? Wegmans-style ambiguity (retailers still drafting supplier letters) is common — get answers in writing.
3. **Test with your actual retailers, on their hardware.** Send dual-marked samples through their lab or a live store test. A code that scans on an iPhone can still fail a fixed scanner.
4. **Instrument the results.** Track scan failures and checkout escalations by account before expanding. See [testing and verification](/gs1-digital-link/testing-verification-gs1-qr) for the workflow.
5. **Don't strip the UPC.** Not until your coverage data — not the calendar — says every scanner in your distribution reads 2D. Tesco earned QR-only status with two years of trials in stores it controls. You don't control your stores.

## Bottom line

Retail 2D readiness is real but radically uneven. Woolworths has six years of production evidence that data-rich codes cut waste and block expired sales; Tesco has gone QR-only on a full range; Amazon and Carrefour prove scale. But most checkouts still can't read your QR code, damaged URIs can't be keyed in, and shoppers already scan the wrong code at self-checkout. So dual-mark, verify account by account, and let your retailers' scanners — not vendor urgency — set the pace for when the UPC comes off.
