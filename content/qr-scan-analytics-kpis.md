---
title: "QR Scan Analytics: The KPIs That Actually Matter for CPG"
description: "The pack QR KPI hierarchy for CPG: honest scan-rate benchmarks, post-scan engagement, CRM capture, and sales lift — numbers you can defend in a budget review."
category: measurement
order: 51
updated: "2026-07-06"
takeaways:
  - "Pack QR codes give CPG brands direct, SKU-level, first-party behavioral data — a class of signal that syndicated panels and retailer aggregates have never provided."
  - "Honest scan-rate benchmarks: 0.3–0.5% per unit sold for a bare back-of-pack code, 1–3% with a generic CTA, 5–8% with a specific front-of-pack CTA, and 10–14% for incentivized connected-packaging campaigns."
  - "QR-initiated journeys average 37% click-through, compared with 2–5% for display ads, making post-scan engagement the strongest per-session metric in most CPG digital programs."
  - "Vendor 'scan-through' figures of 14% or more measure engagement within incentivized campaigns, not scans per unit sold — reconcile the two before reporting either."
  - "Tetra Pak connected-packaging campaigns measured sales lifts of 16%, 18%, and 28%, showing pack QR programs can be tied to revenue, not just engagement."
faq:
  - q: "What is a good QR scan rate for CPG packaging?"
    a: "It depends on execution. A bare code on the back of pack typically gets 0.3–0.5% of units scanned. A generic call to action lifts that to 1–3%. A specific, valuable offer printed front-of-pack reaches 5–8%, and fully incentivized connected-packaging campaigns reach 10–14%. Judge your number against the configuration you actually shipped, not against a vendor's best case."
  - q: "How is scan rate per unit sold calculated?"
    a: "Divide total unique scans of a SKU's code by units of that SKU sold in the same period and market. It is the only scan metric anchored to real distribution, which is why it should sit at the top of your KPI hierarchy. Rates quoted without a units-sold denominator — scans per campaign, scans per page view — are engagement metrics, not scan rates."
  - q: "Why do vendor case studies report much higher scan rates than my packs achieve?"
    a: "Most vendor figures are scan-through or conversion rates measured inside incentivized campaigns — the share of people who scanned and then engaged, or engaged and then converted. They are real numbers, but the denominator is campaign participants, not units sold. Per-unit scan rates for ordinary packaging run 0.3–3%, rising to 5–14% only with front-of-pack placement plus a specific incentive."
  - q: "Can pack QR scans measure sales lift?"
    a: "Yes, when the campaign design allows a comparison. Tetra Pak's connected-package promotions measured a 16% sales increase in Spain, 18% for a Latin American dairy brand, and 28% for another dairy — 300,000 more litres of milk in December 2020 versus the prior year. You need a control period or control market and a promotion tied to the scan to isolate the effect."
  - q: "What can batch-level scan data tell a CPG brand?"
    a: "Because a GS1 Digital Link URI can carry batch and serial numbers alongside the GTIN, scans resolve to a specific production lot. That turns consumer scans into supply chain telemetry: where a batch actually sold and when, how long stock sat before purchase, and — in a recall — which markets scanned the affected lot. No panel or retailer feed offers that granularity."
---

For decades you have paid syndicated panels to tell you, weeks later and in aggregate, roughly who might have bought your product. A QR code on pack inverts that: every scan is a first-party, SKU-level, time-stamped signal from a person physically holding your product. The problem is that most scan dashboards are built to flatter — so here is the KPI hierarchy that survives a budget review.

## What pack QR gives you that panels never did

CPG has always been the data-poor corner of marketing. The retailer owns the transaction, the panel owns the (sampled, delayed) household view, and the brand owns almost nothing. A scannable pack changes the ownership structure: the scan happens on your identifier, resolves through infrastructure you control, and lands on a destination you instrument.

> "CPG companies should really leverage the real estate that they have on their own products and use that to establish a direct connection with their customers."
>
> — Ravi Pratap Maddimsetty, CTO, Uniqode, via [FoodNavigator-USA](https://www.foodnavigator-usa.com/Article/2025/08/11/why-cpg-brands-are-rethinking-connected-packaging-strategy/)

The behavior is there to measure. [Bitly's aggregated statistics](https://bitly.com/blog/qr-code-statistics/) report that 84% of US/UK consumers have scanned a QR code at least once and 32% did so in the past week; 64% of shoppers have scanned a code on a product in-store (1WorldSync, 2024). If you are new to why this matters strategically, start with [why CPG brands should care](/gs1-digital-link/why-cpg-brands-should-care).

What follows is a hierarchy: each KPI is only meaningful if the one above it is measured honestly.

## Scan rate per unit sold: benchmark honestly

The top of the hierarchy is scans divided by units sold — the only metric anchored to your real distribution. The honest benchmarks, from [QR Insights' 2026 CPG analysis](https://www.qr-insights.com/blog/2026-03-19-connected-packaging-cpg-qr-codes-2026):

| Configuration | Typical scan rate per unit sold |
|---|---|
| No CTA, back-of-pack | 0.3–0.5% |
| Generic CTA, back-of-pack | 1–3% |
| Specific CTA, front-of-pack | 5–8% |
| Incentivized connected-packaging campaign | 10–14% |

The floor case is well documented. Cadbury printed QR codes on over a billion chocolate bars with no call to action and no incentive:

> "I never saw a spike of more than a few thousand trying it out."
>
> — Jerry Daykin, former Cadbury/Mondelez global media lead, via [LinkedIn](https://www.linkedin.com/pulse/what-we-learnt-from-accidentally-printing-over-qr-jerry-daykin-fcim)

A few thousand scans on a billion-plus packs is roughly thousandths of a percent. That is what "print it and hope" yields. Set your target against the configuration you actually shipped — a 2% rate on a bare back-of-pack code is excellent; the same 2% on an incentivized front-of-pack campaign is a failure.

## Post-scan engagement: the click-through that embarrasses display

Once someone scans, what happens? [QR Insights](https://www.qr-insights.com/blog/2026-03-19-connected-packaging-cpg-qr-codes-2026) reports QR-initiated journeys average 37% click-through, versus 2–5% for display advertising. That gap is the entire argument for pack media: a scanner has opted in with a physical gesture, holding your product, at a moment of active interest.

Measure it in layers:

- **Landing completion** — did the destination load and render on mobile?
- **Engagement rate** — clicks, video plays, form starts on the destination.
- **Task completion time** — Tetra Pak measured an average of 2 minutes 13 seconds from scan to competition entry in its [connected-package campaigns](https://www.tetrapak.com/en-us/insights/cases-articles/sales-increased-with-connected-package). Short completion times signal a well-built journey.

For campaign-level context, [SeeGap's FMCG data](https://seegap.com/do-people-scan-qr-codes/) shows food and beverage packaging campaigns achieving 4–12% scan-through. A high scan rate with weak post-scan engagement means your offer got people in and your experience lost them — a fixable problem.

## Conversion to an owned audience

Scans are rented attention until you convert them to CRM records. This is where the strongest vendor-reported numbers live — treat them as ceilings, not baselines, and label them as vendor-reported when you present them:

- Love Corn converted 62% of QR engagements into CRM records, adding 27,000 new customers (vendor-reported, [Flowcode](https://www.flowcode.com/blog/case-study-cpg-customer-acquisition)).
- Waterpik hit 76% conversion, five times its goal (vendor-reported, same source).
- NFL Shop generated $250 in revenue per connection (vendor-reported, same source).
- L'Oréal saw 7% conversion and roughly 80% uplift in app installs in a [SeeGap campaign](https://seegap.com/do-people-scan-qr-codes/).

Track repeat scans alongside capture. A second scan from the same device is a loyalty signal no panel can see — it tells you the destination earned a return visit, and it is the raw material for any pack-based loyalty program.

## Geo, time, SKU, and batch: the dimensions panels can't see

Every scan carries dimensions that turn a count into intelligence:

- **Geography and time** reveal where and when engagement actually happens — down to store-cluster level in dense markets, and by daypart everywhere.
- **SKU-level splits** show which products carry the program. Because a GS1 Digital Link URI encodes the GTIN itself, SKU attribution is structural, not inferred from separate campaign URLs.
- **Batch-level data** is the sleeper. A Digital Link URI can carry batch/lot and serial numbers in the path, so scans resolve to a production lot. That makes consumer scans double as supply chain telemetry: how long a batch sat before purchase, which markets it actually reached, and — in a recall — who scanned affected stock. See [GS1 resolvers explained](/gs1-digital-link/gs1-resolvers-explained) for how batch-aware resolution works.

## Sales lift, where you can isolate it

The KPI your CFO cares about. It is measurable when the campaign design permits comparison. [Tetra Pak's connected-package programs](https://www.tetrapak.com/en-us/insights/cases-articles/sales-increased-with-connected-package) measured a 16% sales increase for a scan-and-win campaign in Spain, an 18% lift for a Latin American dairy brand, and a 28% lift for another dairy — 300,000 more litres of milk sold in December 2020 versus December 2019.

Distinguish measured lift from stated intent. Survey claims — 79% of consumers say they are more likely to purchase products with a scannable code (GS1 US 2024 Pulse Survey, via [Bitly](https://bitly.com/blog/qr-code-statistics/)); 57% say they are more likely to buy after connecting with packaging ([Blue Bite, 2022](https://www.prnewswire.com/news-releases/blue-bite-2022-connected-products-us-consumer-trend-report-reveals-57-percent-of-consumers-more-likely-to-buy-from-qr-and-nfc-connected-packaging-301645493.html)) — are useful for building the case, but they are attitudes, not transactions. Report them separately.

## The vanity-metric trap: reconcile before you report

Here is the reconciliation that saves your credibility. Vendor "scan-through rates" of 14% and above measure engagement per incentivized campaign — of the people who encountered the campaign, how many scanned through. Per-unit-sold scan rates for ordinary packaging are 0.3–3%, rising to roughly 5–14% only with front-of-pack placement plus a specific incentive. Both numbers are real; they answer different questions. Presenting a campaign scan-through rate as if it were a per-unit rate is how QR programs lose executive trust.

The discipline starts with counting at all:

> "With dynamic QR codes, you can see how many folks scanned it. Did you get 25, did you get 2,000, did you get 250,000?"
>
> — Ravi Pratap Maddimsetty, CTO, Uniqode, via [FoodNavigator-USA](https://www.foodnavigator-usa.com/Article/2025/08/11/why-cpg-brands-are-rethinking-connected-packaging-strategy/)

Finally, set targets by category, not by vendor deck. [Uniqode's 204-million-scan dataset](https://www.uniqode.com/blog/qr-code-marketing-tips/qr-code-campaigns-high-conversion) shows scan-through of 45.2% for restaurants, 14.9% for food and beverage FMCG, 10.8% for beauty, and 5.8% for retail. If you sell packaged food, benchmarking against restaurant menu codes will make every program look broken; benchmarking against retail's 5.8% will make mediocrity look like victory. Anchor to your own category — then work the levers in [improving scan rates](/gs1-digital-link/improving-qr-scan-rates) and keep destinations current after print, as covered in [your pack is printed, your QR strategy isn't frozen](/gs1-digital-link/iterating-qr-destinations-after-print).

## Bottom line

Pack QR analytics are the first direct, SKU-level, first-party behavioral dataset CPG has ever owned. The hierarchy: scan rate per unit sold (benchmark 0.3–3% typical, 5–14% with front-of-pack incentive), post-scan engagement (37% CTR beats display by an order of magnitude), conversion to owned audience, repeat scans, and sales lift where design allows (Tetra Pak: 16–28%). Label vendor-reported numbers, reconcile scan-through against per-unit rates, and set category-honest targets. Do that, and QR analytics stops being a curiosity slide and becomes the budget defense.
