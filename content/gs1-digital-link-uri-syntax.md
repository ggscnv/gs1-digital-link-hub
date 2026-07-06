---
title: "GS1 Digital Link URI Syntax, Decoded (With Examples)"
description: "Build a conformant GS1 Digital Link URI step by step: 14-digit GTIN padding, fixed qualifier order, query-string attributes, and traps that fail validation."
category: standard
order: 11
updated: "2026-07-06"
takeaways:
  - "A GS1 Digital Link URI follows the pattern https://{domain}/01/{GTIN-14}, with optional qualifiers in the path and data attributes in the query string."
  - "The GTIN must always be 14 digits in the URI path: a 12-digit UPC like 614141123452 becomes 00614141123452, and wrong padding is a conformance failure even though the code still scans."
  - "Path qualifiers after the GTIN follow one fixed order — 22 (consumer product variant), then 10 (batch/lot), then 21 (serial) — and any other sequence is rejected."
  - "Data attributes such as AI 17 (expiry date) and AI 11 (production date) belong in the query string, never in the path."
  - "Convenience alphas like /gtin/ and /lot/ were removed from the GS1 Digital Link standard, so early-adopter URIs that use them no longer conform."
faq:
  - q: "Why does the GTIN have to be 14 digits in a GS1 Digital Link URI?"
    a: "As of URI Syntax 1.4.0, the standard requires the GTIN in the path to be exactly 14 digits. Shorter GTINs — GTIN-8, GTIN-12 (UPC), GTIN-13 (EAN) — must be zero-padded on the left, so 614141123452 becomes 00614141123452. A URI with an unpadded GTIN will still open on a phone, but it fails conformance checking and can break resolver and POS processing."
  - q: "Can I put the expiry date in the path of a Digital Link URI?"
    a: "No. Expiry date (AI 17), production date (AI 11), and other data attributes must go in the query string, for example ?17=270630. Only the primary key (01) and its key qualifiers (22, 10, 21) are allowed in the path. Putting a data attribute in the path produces a non-conformant URI that standards-based parsers will reject."
  - q: "What order do batch, serial, and variant go in?"
    a: "After /01/{GTIN}, the only permitted order is 22 (consumer product variant), then 10 (batch/lot), then 21 (serial number). You can skip any of them, but you cannot reorder them. A URI like /01/…/21/12345XYZ/10/ABC123 — serial before lot — is invalid and gets rejected by conformant resolvers, as implementers have discovered the hard way."
  - q: "Are the readable shortcuts like /gtin/ and /lot/ still allowed?"
    a: "No. These 'convenience alphas' were deprecated in URI Syntax 1.2 and removed entirely as of 1.2.1/1.3.0. Only numeric Application Identifiers — /01/, /10/, /21/ — are valid in the path today. If you printed packaging with /gtin/-style URIs as an early adopter, those codes no longer conform and you should plan a migration."
  - q: "Should I use GS1 Digital Link compression to shorten my URI?"
    a: "The compression standard exists and is lossless — /01/9780345418913 can become /ARHKVAdpQg — but current adoption guidance favors keeping URIs short and uncompressed where possible. Compressed URIs need L3-capable resolvers and tooling to decode. You get most of the density benefit by using a short domain and omitting data you don't need."
  - q: "Will a syntactically wrong Digital Link URI still work?"
    a: "On a phone, usually yes — the camera just opens whatever URL is encoded, which is exactly why syntax errors go unnoticed. But wrong padding, wrong qualifier order, or attributes in the path all fail conformance, which means POS systems, regulators, and trading partners parsing the URI for structured data will get garbage or reject it."
---

Your GS1 QR code is only as good as the URL inside it. Get the syntax right and one code works at checkout, feeds regulators structured data, and opens a web page for shoppers. Get it wrong — by a couple of zeros or a swapped path segment — and it still scans fine on your phone while silently failing every conformance check that matters.

Here's the whole syntax, built up one piece at a time, with the traps implementers have actually hit.

## The anatomy of a Digital Link URI

The [GS1 Digital Link URI Syntax standard](https://ref.gs1.org/standards/digital-link/uri-syntax/) defines one canonical pattern:

```
https://{domain}/01/{GTIN-14}/{qualifier-AI}/{value}...?{attribute-AI}={value}
```

Three zones, three jobs:

| Zone | What goes there | Example |
|---|---|---|
| Domain | Any web domain you control | `id.example.com` |
| Path | Primary key (01 = GTIN) + ordered key qualifiers | `/01/09506000134352/10/ABC123` |
| Query string | Data attributes (dates, weights, etc.) | `?17=270630` |

The numbers — 01, 10, 17 — are [Application Identifiers](/gs1-digital-link/application-identifiers-guide), the same AIs that live in traditional GS1 barcodes. That's the entire trick, as one Hacker News commenter summarized it:

> "This is idea behind GS1 Digital Link, basically QR codes to replace barcodes. The QR code will contain a URL which when scanned provides product information to the consumer. The format of the URL is defined by the standard, so it can contain the EAN for the POS as well as additional data such as expiry date. Almost all 'barcode' scanners in use today can read QR codes so it just needs a software change on the POS."
>
> — fy20, via [Hacker News](https://news.ycombinator.com/item?id=40958625)

Now let's build one.

## Step 1: The domain

Digital Link works on any HTTPS domain. GS1 runs a global resolver at id.gs1.org, but you can — and generally should — use a short domain you own, like `id.yourbrand.com`. What the domain points to (a resolver, ideally) is covered in [our resolver guide](/gs1-digital-link/gs1-resolvers-explained). For syntax purposes, the only rule that matters: shorter is better, because every character adds modules to the printed code.

Starting point:

```
https://id.example.com
```

## Step 2: The GTIN — 14 digits, no exceptions

The primary key for a consumer product is AI 01, the GTIN. It goes first in the path:

```
https://id.example.com/01/09506000134352
```

The trap: as of URI Syntax 1.4.0, the GTIN in the path **must be 14 digits**. Most CPG products carry a 12-digit UPC or 13-digit EAN, so you zero-pad on the left. A UPC of `614141123452` becomes `00614141123452`. A 13-digit EAN gets one leading zero — which is how `9506000134352` becomes the `09506000134352` in our examples.

This is the most insidious error in the whole standard, because a wrongly padded URI is still a perfectly valid URL. Your phone opens it. Your landing page loads. And the URI fails conformance anyway — resolvers and POS parsers keying on a 14-digit GTIN won't match it. If you validate nothing else, validate the padding.

## Step 3: Qualifiers in the path — and the order is fixed

Key qualifiers narrow the identity from "this product" to "this batch" or "this exact unit." For a GTIN, exactly three are allowed in the path, in exactly this order:

| Order | AI | Meaning |
|---|---|---|
| 1st | 22 | Consumer product variant (CPV) |
| 2nd | 10 | Batch or lot number |
| 3rd | 21 | Serial number |

You can skip any of them. You cannot reorder them.

```
https://id.example.com/01/09506000134352/10/ABC123
https://id.example.com/01/09506000134352/10/ABC123/21/456XYZ
```

Both valid. But this —

```
https://id.example.com/01/09506000134352/21/456XYZ/10/ABC123
```

— is rejected, because serial precedes lot. This isn't hypothetical: an implementer filed [GS1 Resolver issue #81](https://github.com/gs1/GS1_DigitalLink_Resolver_CE/issues/81) after discovering by trial and error that `/22/` → `/10/` → `/21/` is the only sequence a conformant resolver accepts. The ordering rule is in chapter 4.9 of the spec, but plenty of teams meet it first as a mystifying rejection error. Now you won't.

## Step 4: Data attributes go in the query string

Everything that *describes* the item rather than *identifies* it — expiry date (AI 17), production date (AI 11), net weight (AI 3103) — belongs in the query string, never the path:

```
https://id.example.com/01/09506000134352/10/ABC123?17=270630
```

That's GTIN 09506000134352, batch ABC123, expiring 30 June 2027. Dates are always six digits, YYMMDD — `270630`, not `2027-06-30`. Multiple attributes chain with `&`:

```
https://id.example.com/01/09506000134352/10/ABC123?17=270630&11=260701
```

The path/query split is a hard rule, not a style preference. Path segments identify; query parameters describe. Put an expiry date in the path and standards-based parsers will reject the URI.

## Two traps: removed shortcuts and tempting compression

**Trap one: convenience alphas are gone.** Early versions of the standard allowed human-readable shortcuts — `/gtin/09506000134352/lot/ABC123` instead of `/01/…/10/…`. These "convenience alphas" were deprecated in URI Syntax 1.2 and **removed entirely as of 1.2.1/1.3.0**.

If your team piloted Digital Link early, audit what's actually printed on packs. URIs with `/gtin/` or `/lot/` in them no longer conform, and new tooling won't parse them. This is a documented migration trap, and it's a useful reminder that the spec has churned: alphas removed, GTIN forced to 14 digits in 1.4.0, ordering rules clarified. Pin your implementation to a spec version and re-validate when you upgrade.

**Trap two: compression.** The standard includes [a lossless compression scheme](https://ref.gs1.org/standards/digital-link/compression/) that can dramatically shorten a URI. Dominique Guinard, who co-chaired the standard, shows the before and after:

> "An uncompressed GS1 Digital Link looks like this: https://dlnkd.tn.gg/01/9780345418913. With GS1 Digital Link compression, the link is transformed (shortened) to: https://dlnkd.tn.gg/ARHKVAdpQg"
>
> — Dominique Guinard, co-chair of the GS1 Digital Link standard, via [Medium](https://domguinard.medium.com/upgrading-the-barcode-to-the-web-gs1-digital-link-turns-five-379382d59cee)

Tempting — fewer characters means a less dense, easier-to-print code. But compressed URIs are opaque: they need L3-capable resolvers and toolkit support to decode, and a human debugging a misprint can't read them. Current adoption guidance favors the simpler path: short domain, uncompressed URI, and only the AIs you actually need.

That "keep the URI short" advice comes straight from production experience. Two years of GS1 UK and Tesco QR pilots found that longer URIs mean denser codes that are harder to print and scan at line speed — density problems belong to [packaging and print](/gs1-digital-link/packaging-print-guidelines-qr), but you prevent them here, in the syntax. Those pilots ended with real conversion at shelf:

> "Tesco moving to QR codes powered by GS1 across an entire range marks a significant step forward for UK retail."
>
> — Anne Godfrey, CEO, GS1 UK, via [GS1 UK](https://www.gs1uk.org/insights/news/Tesco-becomes-the-first-UK-supermarket-to-transition-an-entire-product-range-to-QR-codes-powered-by-GS1)

## A worked example, end to end

Say you're a yogurt brand with EAN 9506000134352, batch-level coding, and a best-practice short domain.

1. Domain: `https://id.example.com`
2. GTIN, zero-padded to 14: `/01/09506000134352`
3. Batch from the filler line: `/10/24A007`
4. Expiry for smart POS markdown: `?17=261115`

```
https://id.example.com/01/09506000134352/10/24A007?17=261115
```

Forty-nine characters after the scheme. Parseable by any conformant system, short enough to print small, and carrying enough structure for batch-level recall pages and expiry-aware retail. If you're still fuzzy on why one URL should do all this, start with [what GS1 Digital Link is](/gs1-digital-link/what-is-gs1-digital-link).

## Bottom line

The syntax is small enough to memorize: `https://domain/01/GTIN-14`, optional qualifiers in the fixed order 22 → 10 → 21, everything else in the query string as `AI=value`. The failure modes are equally memorizable — unpadded GTINs, reordered qualifiers, attributes in the path, and leftover `/gtin/` shortcuts. Every one of them produces a URL that works in a phone browser and fails the standard. Validate against the [spec](https://ref.gs1.org/standards/digital-link/uri-syntax/) before anything goes to print, because packaging is the one place you can't push a hotfix.
