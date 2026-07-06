---
title: "Test Before You Print: The GS1 QR Verification Checklist"
description: "A seven-step pre-press checklist for GS1 Digital Link QR codes: URI syntax, ISO 15415 grading, POS scan testing, resolver checks, and the free GS1 tools."
category: implementation
order: 34
updated: "2026-07-06"
takeaways:
  - "Syntax errors are silent: a Digital Link URI with a 13-digit GTIN or qualifiers in the wrong order still scans and opens a web page, but fails GS1 conformance and point-of-sale extraction."
  - "For a GTIN, the only legal qualifier order in the URI path is CPV (22), then batch/lot (10), then serial (21) — resolvers reject paths with serial before lot."
  - "Wrapping a Digital Link URI in a short-link service destroys the structured GTIN data, so the code becomes a plain marketing QR that a checkout scanner cannot use."
  - "Inline print inspection catches gross defects on every unit, but it is not ISO/IEC 15415 grading — only offline verification with a calibrated grader tells you whether retailers will accept the code."
  - "A GS1-conformant resolver must publish a description file at /.well-known/gs1resolver — checking that one URL is the fastest test of whether your resolver setup is actually conformant."
faq:
  - q: "Why does my GS1 QR code need testing if it already scans on my phone?"
    a: "Because a phone scan only proves the symbol is readable by a forgiving camera. It does not prove the URI syntax is GS1-conformant, that a POS scanner can extract the GTIN, that the print quality grades to ISO/IEC 15415, or that your resolver routes correctly. Each failure mode is invisible to a casual phone test and expensive after printing."
  - q: "What is the correct GTIN format inside a Digital Link URI?"
    a: "Fourteen digits, always. Shorter GTINs — GTIN-8, GTIN-12, GTIN-13 — must be zero-padded on the left, so 9506000134352 becomes 09506000134352 in the path. This is required as of URI Syntax 1.4.0. A 13-digit path segment will still open a web page, which is exactly why the mistake survives casual testing."
  - q: "Can I use a URL shortener with GS1 Digital Link QR codes?"
    a: "No. A short link replaces the structured path — /01/ plus the GTIN and qualifiers — with an opaque token, so a POS scanner reading the code finds no GTIN to extract. The code still works on phones, which hides the damage. If you need short URIs, use a short brand-owned domain or GS1's lossless compression instead."
  - q: "What is ISO/IEC 15415 and do I really need a verifier?"
    a: "ISO/IEC 15415 is the print-quality grading standard for 2D barcodes, measuring parameters like modulation and contrast with a calibrated device. Retailers specify minimum grades, and the Tesco/GS1 UK pilots found modulation defects that phones read happily. Inline inspection is a useful every-unit safety net, but it is not certified grading — you need both."
  - q: "How do I test my resolver before launch?"
    a: "Request /.well-known/gs1resolver and confirm the description file is served. Then test that product-level URIs redirect, that linkType parameters route to the right resources and linkType=linkset returns the full linkset, and that serialized or batch URIs with no specific entry fall back to batch- then product-level content instead of returning an error."
  - q: "Who can verify my codes before I commit to a print run?"
    a: "Your GS1 Member Organisation — GS1 US, GS1 UK, and others — offers testing and verification services and can review both symbol quality and URI conformance. Accredited solution partners and barcode test labs grade physical samples against ISO/IEC 15415. Book this before the production run, not after the packaging is in a warehouse."
---

A bad GS1 QR code doesn't announce itself — it scans fine on your phone, sails through artwork approval, and fails weeks later at a checkout or a conformance review. By then it's printed on a million packs. GS1 UK's QR programme lead puts the cost of that plainly:

> "It's millions of pounds that are lost, hundreds of hours added."
>
> — Roshni Shah, Engagement Manager, QR Programme, GS1 UK, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

This is the checklist that catches those failures while they still cost nothing. Run all seven steps before every new artwork release — they're cheap, and most are free.

## 1. Validate the URI syntax

The most dangerous defects are syntactic, because a wrong URI still opens a web page. Check every URI against the [Digital Link URI syntax](/gs1-digital-link/gs1-digital-link-uri-syntax) rules:

**GTIN must be 14 digits.** Zero-pad shorter GTINs on the left (required as of URI Syntax 1.4.0):

```text
Wrong:  https://id.yourbrand.com/01/9506000134352
Right:  https://id.yourbrand.com/01/09506000134352
```

**Qualifier order is fixed.** After `/01/`, the only permitted sequence is `22` (CPV) → `10` (batch/lot) → `21` (serial). This trips up real implementers — one Resolver CE user discovered by trial and error that `/01/…/21/…/10/…` is rejected ([GitHub issue #81](https://github.com/gs1/GS1_DigitalLink_Resolver_CE/issues/81)):

```text
Wrong:  https://id.yourbrand.com/01/09506000134352/21/SER123/10/LOT2607
Right:  https://id.yourbrand.com/01/09506000134352/10/LOT2607/21/SER123
```

**Data attributes go in the query string, never the path.** Expiry (17), production date (11), net weight (310x) are `?key=value` attributes:

```text
Right:  https://id.yourbrand.com/01/09506000134352/10/LOT2607?17=270413
```

**Dates are exact YYMMDD.** And if anything in your stack dates from early adoption: the "convenience alphas" (`/gtin/`, `/lot/`, `/ser/`) were removed from the standard as of v1.2.1/1.3.0 — numeric AIs only. Full AI reference in the [Application Identifiers guide](/gs1-digital-link/application-identifiers-guide).

## 2. Never wrap the URI in a short-link

It's tempting to run pack URLs through your marketing short-link service for tracking. Don't. A shortener replaces `/01/09506000134352` with an opaque token — the structured GTIN vanishes from the code, POS extraction breaks, and the code silently degrades into a plain marketing QR. It will pass every phone test you throw at it, which is what makes this mistake so common. If length is the concern, use a shorter brand-owned domain or GS1's lossless [compression scheme](https://ref.gs1.org/standards/digital-link/compression/).

## 3. Grade print quality to ISO/IEC 15415 — and mind the inline gap

Two years of Tesco/GS1 UK pilots found modulation (ink bleed into white modules) to be the most common physical defect — and it's one a phone reads through happily. Two layers of inspection, with different jobs:

| Method | Coverage | What it tells you |
|---|---|---|
| Offline ISO/IEC 15415 verification | Sampled units, calibrated grader | The grade retailers actually accept |
| Inline vision inspection | Every unit, at line speed | Catches gross defects in real time — but is not certified grading |

The gap between them is where trouble hides: an inline camera can pass codes that grade C offline. Pull graded samples from the production line running at production speed — bench proofs don't count. The physical specs behind the grades (X-dimension, DPI, heat, substrate, quiet zone) are covered in [the print guidelines](/gs1-digital-link/packaging-print-guidelines-qr).

## 4. Scan-test like the real world

> "Just because you can scan it with your phone doesn't mean it'll scan at point of sale."
>
> — Phil Archer, Web Solutions Director, GS1, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

Build a scan matrix and work through it on final printed samples:

- **Phones:** several models across iOS and Android, old and new, native camera app.
- **Lighting:** bright retail lighting, dim home lighting, glare off glossy film.
- **Angles and distance:** handheld, one-pass scans — not patient close-ups.
- **POS hardware:** actual retail scanners, ideally at a partner retailer's lane or your GS1 Member Organisation's lab. This is the test that phone scanning cannot substitute for.

Verify not just *that* the code reads, but *what* is read: the scanner must extract the correct 14-digit GTIN (and batch/serial where present) from the URI.

## 5. Check the resolver's behavior

If your codes resolve through a resolver, test it like production infrastructure — misconfigured resolvers have shipped raw JSON to shoppers' phones instead of redirecting.

- **Conformance file:** `https://id.yourbrand.com/.well-known/gs1resolver` must return the Resolver Description File. Its presence is the basic conformance test.
- **Redirects:** a plain product URI redirects immediately to the default destination; `?linkType=` variants route to the matching resource; `linkType=linkset` (or `Accept: application/linkset+json`) returns the full linkset instead of redirecting.
- **Fallback chain:** scan a serialized URI for which no serial-specific entry exists — it should fall back serial → batch → product-level content, never 404. Shoppers scan units, not database rows.
- **The destination itself:** live, mobile-first, and owned by someone. The most common connected-packaging failure isn't the code at all:

> "They sometimes send a QR code to a destination that doesn't exist anymore."
>
> — Ravi Pratap Maddimsetty, CTO, Uniqode, via [FoodNavigator-USA](https://www.foodnavigator-usa.com/Article/2025/08/11/why-cpg-brands-are-rethinking-connected-packaging-strategy/)

More on resolver architecture and linkTypes in [GS1 resolvers, explained](/gs1-digital-link/gs1-resolvers-explained).

## 6. Use GS1's free tooling

Three tools that belong in every pre-press workflow:

- **[interpretGS1scan demo](https://gs1.github.io/interpretGS1scan/)** — scan your printed sample and see exactly which AIs and values a standards-aware reader extracts. If the GTIN doesn't appear here, POS won't find it either.
- **[GS1 Barcode Syntax Resource](https://ref.gs1.org/tools/gs1-barcode-syntax-resource/)** — GS1's production-grade validation libraries (including iOS/Android) for checking AI syntax programmatically in your code-generation pipeline.
- **[Resolver conformance test suite](https://github.com/gs1/GS1DL-resolver-testsuite)** — automated checks of your resolver against the resolver standard.

A caution if you build validation into your own JS tooling: the older `GS1DigitalLinkToolkit.js` has open, unanswered issues, including breakage in modern JavaScript environments and a parser bug. Prefer the Barcode Syntax Resource, and test whatever library you adopt.

## 7. Get a second pair of eyes from GS1

Before the production run, put samples and URIs in front of your GS1 Member Organisation or an accredited solution partner. MOs offer verification services, run POS-grade test equipment, and see other brands' failure modes weekly. This is also the right moment to confirm anything retailer-specific — minimum grades, placement expectations, dual-marking requirements — while changes still cost an email instead of a reprint.

## Bottom line

Every failure this checklist catches is invisible to the test everyone actually runs — pointing a phone at the artwork proof. Syntax errors, short-link wrapping, modulation, failed POS extraction, and misbehaving resolvers each fail silently at approval time and get expensive at exactly the moment the presses start. Here is the whole discipline on one page:

| # | Check | Tool |
|---|---|---|
| 1 | 14-digit GTIN, qualifier order 22→10→21, attributes in query string, YYMMDD dates | Barcode Syntax Resource |
| 2 | No short-link wrapping | Eyeball the URI |
| 3 | ISO/IEC 15415 grade on line-speed samples; don't trust inline alone | Calibrated verifier |
| 4 | Phone matrix + real POS scanners; correct GTIN extracted | interpretGS1scan + retail hardware |
| 5 | /.well-known/gs1resolver, linkType routing, serial→batch→product fallback, live destination | curl + conformance suite |
| 6 | Automated syntax validation in the generation pipeline | GS1 free tools |
| 7 | GS1 MO / solution partner review | Your MO |

Run it on every new artwork release, not just the first — a revised layout, a new converter, or a substrate change can silently reintroduce any of these failures. Seven checks, mostly free, a few days of effort: that's the price of not being the brand explaining to finance how a QR code cost millions.
