---
title: "Application Identifiers: The 15 AIs CPG Marketers Actually Meet"
description: "A plain-English guide to GS1 Application Identifiers: the 15 AIs on consumer packs, which go in the path vs. query string, and what each one enables."
category: standard
order: 12
updated: "2026-07-06"
takeaways:
  - "Application Identifiers (AIs) are numeric prefixes with standardized meanings — 01 always means GTIN, 10 always means batch/lot, 17 always means expiry date — in every GS1 barcode and Digital Link URI worldwide."
  - "In a GS1 Digital Link URI, only AI 01 (GTIN) and its key qualifiers 22, 10, and 21 may appear in the path; every other AI is a data attribute that belongs in the query string."
  - "AI 10 (batch/lot) enables batch-level recall pages, AI 17 (expiry) enables expiry-based markdown at POS, and AI 21 (serial) enables per-unit experiences like loyalty and authentication."
  - "GS1 date AIs are always six digits in YYMMDD format, so 30 June 2027 is encoded as 270630 — not 2027-06-30."
  - "A confirmed parser bug in GS1's own toolkit let AI 37 greedily swallow four other fields, which is why independent validation of encoded data matters before print."
faq:
  - q: "What is a GS1 Application Identifier?"
    a: "An Application Identifier is a 2-to-4-digit numeric prefix that tells any GS1-conformant system what the data following it means. AI 01 is always a GTIN, 10 is always a batch/lot number, 17 is always an expiry date. The same AIs work in traditional barcodes, GS1 DataMatrix, and GS1 Digital Link URIs, which is what makes one identification system work across POS, supply chain, and the web."
  - q: "Which AIs go in the path of a Digital Link URI and which go in the query string?"
    a: "For a consumer product, only the primary key AI 01 (GTIN) and its three key qualifiers — 22 (consumer product variant), 10 (batch/lot), 21 (serial) — may appear in the path, in that fixed order. All other AIs, including dates (11, 15, 17), weights (3103), and counts (30), are data attributes and must go in the query string, e.g. ?17=270630."
  - q: "What is the difference between AI 15 (best before) and AI 17 (expiration)?"
    a: "Both are six-digit YYMMDD dates, but they carry different meanings. Best before (15) is a quality threshold — the product is still safe afterward but may decline in quality. Expiration (17) is a use-by limit tied to safety or efficacy. Retail systems treat them differently for markdown and removal decisions, so encoding the wrong one misrepresents your product's shelf-life policy."
  - q: "Do I need a serial number (AI 21) on every consumer pack?"
    a: "No — serialization is optional and most CPG categories start with batch-level (AI 10) coding. Serials become worth the operational cost when you want per-unit capabilities: anti-counterfeit authentication, unit-level traceability, or loyalty mechanics that must distinguish one pack from another. Serialized printing typically forces digital or hybrid presses, since every code is unique."
  - q: "Why did the AI 37 parser bug matter if AI 37 is a case-level identifier?"
    a: "Because it showed that even GS1's own reference toolkit can misparse valid element strings — AI 37 greedily captured four subsequent fields into one value. If your data pipeline had consumed that output, downstream systems would have seen no weight, no best-before date, and no batch. The lesson applies to every AI: validate encoded data with independent tools before committing it to print."
---

Every GS1 barcode ever scanned — and every GS1 Digital Link URI — is built from the same vocabulary: Application Identifiers. Learn about fifteen of them and you can read any pack, brief any developer, and catch encoding errors before they're printed a million times. Ignore them and you're approving artwork you can't actually verify.

Here are the AIs you'll actually meet, what each one does for your brand, and one cautionary tale about trusting parsers.

## What an Application Identifier is

An Application Identifier (AI) is a short numeric prefix with a globally standardized meaning. `01` always means "the next 14 digits are a GTIN." `10` always means "what follows is a batch/lot number." `17` always means "six-digit expiry date, YYMMDD."

That's the entire concept — a shared dictionary, maintained by GS1, that lets a filler line in Poland, a POS system in Ohio, and a recall page on your website all interpret the same data identically. In a traditional barcode, AIs are encoded in element strings like `(01)09506000134352(10)ABC123`. In a [GS1 Digital Link URI](/gs1-digital-link/gs1-digital-link-uri-syntax), the same AIs become URL components:

```
https://id.example.com/01/09506000134352/10/ABC123?17=270630
```

Same data, now also a web address.

## The 15 AIs that matter on consumer packs

| AI | Name | Format | Path or query? | Why you care |
|---|---|---|---|---|
| 01 | GTIN | 14 digits | Path (primary key) | Your product's identity; required |
| 22 | Consumer product variant (CPV) | Up to 20 chars | Path qualifier (1st) | Distinguishes promo/regional variants under one GTIN |
| 10 | Batch/lot number | Up to 20 chars | Path qualifier (2nd) | Batch-level recalls, freshness content |
| 21 | Serial number | Up to 20 chars | Path qualifier (3rd) | Per-unit authentication, loyalty, traceability |
| 11 | Production date | 6 digits YYMMDD | Query | Freshness claims, traceability |
| 13 | Packaging date | 6 digits YYMMDD | Query | Supply chain and quality workflows |
| 15 | Best before date | 6 digits YYMMDD | Query | Quality threshold; markdown logic |
| 16 | Sell by date | 6 digits YYMMDD | Query | Retail rotation |
| 17 | Expiration date | 6 digits YYMMDD | Query | Safety limit; expiry-based POS markdown |
| 30 | Variable count | Up to 8 digits | Query | Variable-measure items |
| 37 | Count of units contained | Up to 8 digits | Query | Case/logistics level (you'll meet it on cases) |
| 3103 | Net weight, kg (3 decimals) | 6 digits | Query | Variable-weight pricing (e.g. cheese, meat) |
| 8008 | Production date and time | 8–12 digits | Query | Time-stamped traceability |
| 8200 | Extended packaging URL | Up to 70 chars | Query | Legacy pointer to product page; largely superseded by Digital Link itself |
| 02 | GTIN of contained items | 14 digits | Query (logistics labels) | Identifies what's inside a shipping case |

Two structural rules to internalize. First, only 01 and its three key qualifiers — 22, 10, 21, in that order — ever appear in the URI path. Second, everything else is a data attribute and goes in the query string. The [URI syntax guide](/gs1-digital-link/gs1-digital-link-uri-syntax) covers why breaking either rule fails conformance.

## Identity AIs: from "a product" to "this exact pack"

AI 01 identifies the product line. Add 10 and you've identified the batch. Add 21 and you've identified the individual unit. Each step down that ladder narrows what a scan can know — and widens what marketing can do with it.

Batch-level coding (10) is the workhorse. It's what lets a recall page say "your pack is affected" instead of "check the bottom of your pack against this list" — see [recalls and crisis management](/gs1-digital-link/product-recalls-crisis-management) for how brands operationalize that.

Serialization (21) is the premium tier: per-unit authentication, "already claimed" loyalty redemptions, unit-level provenance. It's operationally demanding — every printed code is unique — but it's been proven at consumer scale for years:

> "The Kezzler technology makes it easy to digitize hundreds of thousands of individual products with a GS1 Digital Link code."
>
> — Rob Van Stek, FrieslandCampina, via [Kezzler](https://kezzler.com/news/dutch-company-to-implement-the-new-gs1-digital-link-standard/)

FrieslandCampina used serialized Digital Link codes on baby formula — a category where "is this pack genuine?" is a question parents genuinely ask. If your loyalty roadmap includes scan-to-earn, serials are what prevent one pack earning points twice; [the loyalty guide](/gs1-digital-link/qr-loyalty-retention-cpg) goes deeper.

## Date AIs: five flavors, one format

GS1 defines five date AIs you'll see on consumer goods: production (11), packaging (13), best before (15), sell by (16), and expiration (17). All are exactly six digits, YYMMDD. 30 June 2027 is `270630`. There is no dash, no century, no exceptions — a well-meaning developer formatting a date as `2027-06-30` has just produced non-conformant data.

The distinction that trips up marketing teams: **15 is a quality promise, 17 is a safety limit.** Retail systems increasingly act on these at scan time — expiry-based markdown at POS is one of the flagship Sunrise 2027 use cases, where a 2D scan at checkout can automatically discount short-dated stock instead of relying on shelf-edge stickers. Encode the wrong date AI and that automation misrepresents your product.

## Weights, counts, and the long tail

AI 3103 (net weight in kilograms, three decimal places) matters for variable-measure products — the deli, meat, and cheese categories where price depends on weight. AIs 30, 37, and 02 mostly live on cases and logistics units rather than consumer packs, but you'll meet them in any conversation involving your supply chain team. AI 8200, the "extended packaging URL," is the pre-Digital-Link way of pointing a barcode at a web page; Digital Link makes the whole URI the web page, which is rather the point.

## The AI-37 bug: why validation isn't optional

In April 2026, an implementer filed [issue #4 against GS1's own Digital Link toolkit](https://github.com/gs1/GS1DigitalLinkToolkit.js/issues/4). Given the valid element string `(02)08027815112515(37)80(3102)100000(15)270413(10)005648`, the parser let AI 37 greedily capture everything after it, returning `"37": "8031021000001527041310005648"` — the count, the weight, the best-before date, and the batch number all mashed into one meaningless value.

One bug, four fields silently destroyed. And it sat in the reference toolkit implementers are told to start with. It's not the only rot in that repo — another issue, open and unanswered since late 2025, reports the companion library breaking entirely in modern JavaScript:

> "digital-link.js depends on an outdated version of the apglib library, which no longer works in modern JavaScript environments"
>
> — kelkes, via [GitHub](https://github.com/gs1/GS1DigitalLinkToolkit.js/issues/3)

The takeaway isn't "avoid GS1 tooling." It's that encoded AI data must be verified independently — with more than one parser, against the spec, before print. Because when a bad code reaches production packaging, the cost isn't abstract:

> "It's millions of pounds that are lost, hundreds of hours added"
>
> — Roshni Shah, Engagement Manager, QR Programme, GS1 UK, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

Build a validation step into your artwork approval workflow — [testing and verification](/gs1-digital-link/testing-verification-gs1-qr) covers the tooling.

## How to brief your team

You don't need to memorize the full GS1 General Specifications. You need to specify, per SKU, which AIs your pack will carry and why:

1. **Every pack:** 01 (GTIN, 14 digits, zero-padded).
2. **If you want batch-level recall and freshness content:** add 10.
3. **If retail partners will act on dates:** add 17 or 15 in the query string — and be deliberate about which.
4. **If you need per-unit experiences:** add 21, and budget for serialized printing.
5. **Everything else:** only if a trading partner or regulator asks.

Each AI you add lengthens the URI and densifies the printed code, so this is a real cost-benefit decision, not a checklist to maximize.

## Bottom line

Application Identifiers are the vocabulary of the entire GS1 system: 01 is who you are, 22/10/21 narrow it to variant, batch, and unit, the date AIs say how long you're good for, and everything rides in a fixed grammar of path and query string. Fifteen AIs cover essentially everything a CPG marketer will encounter. Learn them, decide deliberately which ones each SKU carries, and never let encoded data reach print on the word of a single parser — GS1's own toolkit has proven that even reference code gets it wrong.
