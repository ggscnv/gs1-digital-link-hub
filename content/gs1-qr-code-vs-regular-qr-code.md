---
title: "GS1 QR Code vs. Regular QR Code: What's Actually Different"
description: "A regular QR code scans on phones but fails at checkout and for compliance. See what makes a GS1 QR code different — and when a plain QR is still fine."
category: foundations
order: 2
updated: "2026-07-06"
takeaways:
  - "A regular marketing QR code contains a bare URL with no structured product data, so it opens on a phone but cannot ring up a sale at a retail point of sale."
  - "A GS1 QR code carries a GS1 Digital Link URI — the GTIN embedded in the URL path — so the same code works at checkout, on a consumer's phone, and for compliance."
  - "Wrapping a GS1 Digital Link in a short-link service (bit.ly-style) destroys the structured data and breaks point-of-sale extraction, even though the code still scans on phones."
  - "Phone-scannability does not guarantee POS-scannability: Tesco and GS1 UK found print quality and code structure both determine whether a code survives a real checkout."
  - "A plain QR code is still fine for non-pack uses like posters, receipts, and CTV ads — anywhere the code never needs to identify a product to a scanner."
faq:
  - q: "What is the difference between a GS1 QR code and a normal QR code?"
    a: "The difference is the data inside, not the appearance. Both look like standard QR codes. A normal QR code holds a bare URL chosen by a marketer. A GS1 QR code holds a GS1 Digital Link URI — a URL structured to the GS1 standard, with the 14-digit GTIN in the path — so retail scanners, apps, and regulators can extract product data from it."
  - q: "Can a regular marketing QR code be scanned at a retail checkout?"
    a: "It will physically scan, but the point of sale can't do anything with it because there's no GTIN inside to look up. As Phil Archer of GS1 puts it, 'Just because you can scan it with your phone doesn't mean it'll scan at point of sale.' Only a code carrying structured GS1 identifiers can ring up a sale."
  - q: "Can I use a short link or URL shortener inside a GS1 QR code?"
    a: "No — not if the code needs to work at point of sale or for compliance. A shortener replaces your structured Digital Link URI with an opaque redirect URL, so the GTIN, batch, and expiry data disappear from the code itself. The scanner sees only the short link. Use your own short brand domain in a conformant URI instead."
  - q: "Do GS1 QR codes cost more to create than regular QR codes?"
    a: "Generating a Digital Link URI from a GTIN you already license is free — in the US, a single GTIN is $30 one-time, with annual fees only for prefixes and bundles. The real costs are the same for either code type: artwork changes, print verification, and maintaining the destination. The incremental cost of making the code GS1-conformant is close to zero."
  - q: "When is a plain QR code still the right choice?"
    a: "Whenever the code never needs to identify a product to a machine: posters, shelf talkers, receipts, business cards, TV and CTV ads, event signage, direct mail. In those contexts there is no point of sale or regulator scanning it, so a well-built marketing QR with a maintained destination is entirely fine — and simpler."
  - q: "Will my existing marketing QR codes stop working after Sunrise 2027?"
    a: "They'll keep opening on phones — nothing breaks for consumers. But they'll never do checkout or compliance duty, so packs would still need a separate barcode, and you'd forfeit the one-code consolidation the 2D transition offers. As retailers upgrade scanners for Sunrise 2027, packs are the one place where plain QR codes become a dead end."
---

Your pack probably already has a QR code on it. Here's the uncomfortable news: if it was made in a standard QR generator and points at a campaign URL, it's invisible to every retail checkout and every regulator on Earth. It scans beautifully on a phone — and that's all it will ever do.

The difference between that code and a GS1 QR code isn't visual. It's what's inside.

## The marketing-QR trap

Most QR codes on consumer packaging today are plain marketing links: `https://brand.com/summer-promo` encoded into a square. They were cheap to make, they open on any phone, and for a campaign microsite they do the job.

The trap is assuming that because the code scans, it *works* — in the sense retailers and regulators mean. It doesn't. There's no GTIN inside, no batch, no expiry. A point-of-sale scanner reading it finds a URL it cannot map to a product. Bar Code Graphics, a GS1-accredited barcode testing firm, [flags this as one of the most common implementation mistakes](https://www.barcode.graphics/common-mistakes-companies-make-when-implementing-gs1-digital-link-qr-codes/): brands believe they've "done QR" when they've only done marketing QR.

Phil Archer, GS1's Web Solutions Director, compressed the whole problem into one sentence during the Tesco pilot program:

> "Just because you can scan it with your phone doesn't mean it'll scan at point of sale"
>
> — Phil Archer, Web Solutions Director, GS1, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

And the stakes at retail scale are not hypothetical. When a code fails at the till, someone types numbers by hand, queues grow, and product gets pulled:

> "It's millions of pounds that are lost, hundreds of hours added"
>
> — Roshni Shah, Engagement Manager, QR Programme, GS1 UK, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

## Structured identifiers vs. a bare URL

A GS1 QR code is an ordinary QR code whose payload follows the [GS1 Digital Link syntax](/gs1-digital-link/what-is-gs1-digital-link). Compare the two payloads:

```
Regular QR:  https://brand.com/summer-promo

GS1 QR:      https://id.brand.com/01/09506000134352/10/LOT42?17=270630
```

Both are URLs. But the second one is machine-readable *as product data*: `01` flags the 14-digit GTIN, `10` the batch, `17` the expiry date. A POS system doesn't visit the website — it parses the path, extracts `09506000134352`, and rings up the sale exactly as if it had read a barcode. A regulator's tooling can extract the same identifiers for compliance checks. A phone just opens the link.

One structured URL, three working outcomes. One bare URL, one outcome. That's the entire difference — and it's why the structure rules (14-digit GTIN padding, qualifier order, dates in the query string) matter enough to have [their own guide](/gs1-digital-link/gs1-digital-link-uri-syntax).

## The short-link wrapper trap

Here's the failure mode that catches teams who *know* about Digital Link: building a perfect conformant URI, then running it through a short-link service to make the QR code less dense.

The shortener swaps your structured URL for something like `https://sho.rt/x7Kp2`. The redirect still lands consumers on the right page — so on a phone, everything appears to work. But the QR code now *contains* only the opaque short link. The GTIN is gone from the payload. A POS scanner parses `/x7Kp2` and finds nothing; it will not follow redirects to discover your product data. This trap is well documented by practitioners implementing the standard ([dev.to technical guide](https://dev.to/nchgzl/gs1-digital-link-qr-code-implementation-the-technical-guide-4ja5)).

The legitimate way to get a shorter code: use a short brand-owned domain in the conformant URI itself, and keep the URI lean. GS1 also publishes an official compression scheme that can shrink `/01/9780345418913` to `/ARHKVAdpQg` reversibly — though the Tesco pilots' advice was simpler: keep the URI short and uncompressed where possible.

## Dual use: the whole point of doing it right

Why go to the trouble? Because a conformant GS1 QR code is the only version that consolidates jobs:

- **Checkout** extracts the GTIN and processes the sale — and can act on batch/expiry data, for instance blocking recalled or expired stock.
- **Consumers** scan the same code and reach a destination you control, which can be batch-aware because the batch travels in the URL.
- **Compliance** frameworks (EU wine e-labels today, Digital Product Passports next) expect exactly this mechanism: product data behind a standardized carrier.

A marketing QR does one of those three. The routing between audiences is handled by a resolver — see [GS1 resolvers, explained](/gs1-digital-link/gs1-resolvers-explained) — and the retail side of the equation depends on scanner upgrades tracked in [retailer POS readiness](/gs1-digital-link/retailer-pos-readiness).

## Side-by-side comparison

| | Regular (marketing) QR | GS1 QR code (Digital Link) |
|---|---|---|
| Payload | Bare URL, any format | GS1 Digital Link URI, standardized syntax |
| Product data inside | None | GTIN (14-digit), optional batch, serial, expiry |
| Scans on a phone | Yes | Yes |
| Works at retail POS | No — no GTIN to extract | Yes — GTIN parsed from the URL path |
| Compliance / DPP ready | No | Yes — designed for tiered regulated data |
| Can replace the barcode | Never | Yes, as POS systems upgrade (Sunrise 2027) |
| Survives a short-link wrapper | Yes (it's just a link) | No — wrapper strips the structured data |
| Destination changeable after print | Yes, if dynamic | Yes, via resolver — per product, batch, or serial |
| Governance | None — anything goes | GS1 standard, conformance-testable |

Note what's *identical*: the printed square. Shoppers can't tell them apart, and neither can your eye. Only the payload — and a verification scan — reveals which one you have. That's why [testing and verification](/gs1-digital-link/testing-verification-gs1-qr) is a standing step in any pack rollout, not a one-time check.

## When a plain QR code is still fine

This isn't a sermon against ordinary QR codes. They remain the right tool wherever no machine needs product identity:

- **Out-of-store media** — posters, billboards, CTV ads, print, direct mail.
- **In-store non-pack surfaces** — shelf talkers, end-caps, receipts.
- **Ephemeral campaigns** — a code living six weeks on a promo display doesn't need a 20-year identifier scheme.
- **Anything that isn't a product** — event badges, menus, business cards.

The decision rule is one question: **will this code ever need to identify a product to a scanner that isn't a phone?** If no, a plain dynamic QR with a maintained destination is fine. If yes — and on packaging, with [Sunrise 2027](/gs1-digital-link/sunrise-2027-explained) approaching, the answer is trending hard toward yes — build it as a GS1 QR code from the start.

One caveat even for plain codes: print quality discipline still applies. The Tesco/GS1 UK pilots found that phone cameras forgive defects that retail scanners and high-speed lines don't, and that substrate and ink behavior can quietly degrade any code. If it's going on a pack, treat it seriously either way.

## How to tell which one you have

Quick audit for your current packs: scan the code and look at the URL before it redirects.

- If you see `/01/` followed by 14 digits in the path — you have a Digital Link URI.
- If you see a shortener domain or a campaign slug — it's a marketing QR, whatever the vendor's invoice said.
- Then check the *printed* payload, not just the landing page: a conformant URI wrapped in a shortener fails the audit even though the destination looks right.

GS1 publishes a free [scan interpreter](https://gs1.github.io/interpretGS1scan/) that decodes any scanned string and tells you exactly which GS1 identifiers it contains — a two-minute check worth running on every SKU.

## Bottom line

A GS1 QR code and a regular QR code look identical and behave identically on a phone — the difference is that only one of them carries structured product identity that checkouts and regulators can read. On packaging, that difference decides whether your code can eventually replace the barcode or is forever a second square doing one job. Keep plain QR codes for posters and receipts; put GS1 Digital Link on the pack — and never let a short-link wrapper undo the work.
