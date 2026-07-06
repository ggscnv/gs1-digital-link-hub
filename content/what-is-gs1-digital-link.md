---
title: "What Is GS1 Digital Link? A Plain-English Guide for CPG Brands"
description: "GS1 Digital Link turns the barcode into a web address. Learn how one QR code serves checkout, consumers, and regulators — explained for CPG marketers."
category: foundations
order: 1
updated: "2026-07-06"
takeaways:
  - "GS1 Digital Link is a GS1 standard that encodes product identifiers like the GTIN inside an ordinary web URL, so one QR code works at retail checkout and on a shopper's phone."
  - "In a GS1 Digital Link URI, the GTIN sits in the URL path after /01/, the batch or lot number follows after /10/, and attributes like expiry date go in the query string."
  - "GS1 Digital Link is a data syntax, not a barcode type — the same URI can be carried in a QR code, a GS1 DataMatrix, or an NFC tag."
  - "In April 2026, Tesco became the first UK supermarket to convert an entire own-label product range — its core sausage range — to QR codes powered by GS1, after two years of pilots."
  - "The standard was co-chaired by Dominique Guinard, whose team deployed the first mass-scale implementation with MOWI, the leading provider of Atlantic salmon."
faq:
  - q: "What is GS1 Digital Link in simple terms?"
    a: "GS1 Digital Link is a standard way of writing your product's barcode data as a web address. The GTIN — the same number inside today's UPC/EAN barcode — is embedded in the URL path, along with optional data like batch and expiry date. Put that URL in a QR code and it can be scanned at checkout like a barcode and opened on a phone like a link."
  - q: "Is GS1 Digital Link the same thing as a QR code?"
    a: "No. GS1 Digital Link is the syntax — the rules for structuring product data as a URL. The QR code is just one carrier that holds it. The same Digital Link URI can also be encoded in a GS1 DataMatrix or an NFC tag. A QR code only counts as a 'GS1 QR code' when the URL inside follows the Digital Link standard."
  - q: "Does GS1 Digital Link replace the GTIN or UPC number?"
    a: "No. It repackages the identifiers you already license from GS1. Your GTIN stays exactly the same — it simply appears as a 14-digit number in the URL path (shorter GTINs are zero-padded to 14 digits). Point-of-sale systems extract that GTIN from the URL and process the sale exactly as they would from a traditional barcode."
  - q: "Who created and governs the GS1 Digital Link standard?"
    a: "GS1, the same not-for-profit standards body that manages GTINs and the barcode system used at retail worldwide. The Digital Link standard was co-chaired by Dominique Guinard, co-founder and CTO of EVRYTHNG (later acquired by Digimarc). GS1 publishes the URI syntax specification, the resolver standard, and conformance test tooling."
  - q: "Is anyone actually using GS1 Digital Link on real products?"
    a: "Yes. Tesco converted its entire own-label core sausage range to GS1-powered QR codes in April 2026 after two years of pilots. MOWI, the leading Atlantic salmon supplier, ran the first mass-scale deployment. FrieslandCampina used it to serialize hundreds of thousands of individual baby-formula products, billed at the time as the world's largest Digital Link deployment."
  - q: "Do I need special software to create a GS1 Digital Link QR code?"
    a: "You need two things: a correctly formatted URI (your GTIN and any qualifiers arranged per the standard) and a QR code that encodes it. Generating the URI from a licensed GTIN is free. Most brands also stand up or rent a resolver — the web service that decides where each scan should land — though a resolver is not strictly required just to print a conformant code."
---

The barcode that has sat on your packaging since the 1970s is becoming a web address. That's the entire idea behind GS1 Digital Link: take the product identifiers retailers already trust — starting with the GTIN — and express them as a standard URL, so one QR code can ring up a sale, open a landing page, and satisfy a regulator.

If you market consumer packaged goods, this standard will reshape the most valuable square inch you own: the pack. Here's what it is, without the engineering jargon.

## The problem with the barcode you have now

The linear barcode is one of the most successful standards ever shipped. But it does exactly one job: it tells a point-of-sale scanner which product is crossing the belt. It says nothing about the batch, the expiry date, or where this specific item came from — and it's invisible to your consumer.

Dominique Guinard, who co-chaired the GS1 Digital Link standard, puts it plainly:

> "the barcode has two major shortcomings. Unlike QR codes or NFC tags, barcodes are not scannable nor readable by consumers via a smartphone"
>
> — Dominique Guinard, co-chair of the GS1 Digital Link standard and co-founder/CTO of EVRYTHNG, via [Medium](https://domguinard.medium.com/upgrading-the-barcode-to-the-web-gs1-digital-link-turns-five-379382d59cee)

Brands have papered over this gap for years by adding a second code — a marketing QR pointing at a campaign URL. So packs now carry a barcode for the till and a QR for the phone, each ignorant of the other. GS1 Digital Link collapses them into one.

## The core idea: your barcode, as a URL

GS1 Digital Link defines a standard way to write GS1 identifiers inside an ordinary web address. Instead of a barcode that only a retail scanner understands, you get a URL that *both* a retail scanner and a smartphone understand.

The point-of-sale system reads the URL, extracts the 14-digit GTIN from the path, and processes the sale as usual. A shopper's phone opens the same URL in a browser and lands on whatever experience you've chosen to serve. Same code, two completely different — and equally correct — outcomes.

> "That is the beauty of the new GS1 Digital Link, it blurs the line between off and online information."
>
> — Frits van den Bos, Innovation Manager, GS1 Netherlands, via [Kezzler](https://kezzler.com/news/dutch-company-to-implement-the-new-gs1-digital-link-standard/)

## Anatomy of a Digital Link URI

Here's a realistic example, decoded piece by piece:

```
https://id.brand.com/01/09506000134352/10/LOT42?17=270630
```

- **`https://id.brand.com`** — a domain you control. Brands typically use a dedicated subdomain (like `id.` or `link.`) so packaging URLs stay stable even if marketing sites get restructured.
- **`/01/09506000134352`** — the GTIN. `01` is the GS1 Application Identifier (AI) for GTIN, and the value must be 14 digits — shorter GTIN-8/12/13 numbers are zero-padded on the left. This is the piece the checkout scanner cares about.
- **`/10/LOT42`** — the batch/lot number, using AI `10`. Qualifiers like this live in the path, in a strictly defined order.
- **`?17=270630`** — the expiry date, using AI `17` in YYMMDD format (here, 30 June 2027). Data attributes like expiry, production date, and net weight always go in the query string, never the path.

That's the whole grammar: primary identifier in the path, ordered qualifiers after it, attributes as query parameters. There are real precision rules underneath — qualifier ordering, 14-digit padding, exact date formats — which we cover in the [URI syntax deep dive](/gs1-digital-link/gs1-digital-link-uri-syntax) and the [Application Identifiers guide](/gs1-digital-link/application-identifiers-guide).

## One code, three audiences

The reason this matters to a marketer, not just a packaging engineer, is what a single conformant code can do simultaneously:

- **Point of sale.** The scanner extracts the GTIN and rings up the item. Because batch and expiry can ride along, retailers can also block the sale of expired or recalled stock at the till.
- **Consumers.** The same scan on a phone resolves to a web destination you control — usage content, provenance, loyalty, promotions. Because the URL can carry batch-level data, that page can be batch-aware.
- **Regulators and supply chain.** Compliance information — ingredients, safety data, disposal instructions — can be served from the same identifier, which is exactly the mechanism emerging EU rules anticipate.

The routing layer that decides which audience gets which destination is called a resolver — a small but important piece of infrastructure explained in [GS1 resolvers, explained](/gs1-digital-link/gs1-resolvers-explained).

## Digital Link vs. QR codes: syntax vs. carrier

A common confusion worth killing early: GS1 Digital Link is **not** a type of QR code. It's a *syntax* — rules for structuring data. The QR code is a *carrier* — a way of printing that data so a camera can read it.

The same Digital Link URI can be carried in a QR code, a GS1 DataMatrix (common in healthcare), or an NFC tag. And conversely, most QR codes on packs today are *not* GS1 Digital Link — they're bare marketing URLs with no structured product data inside, which is why they scan on phones but do nothing at checkout. That distinction has real commercial consequences, and it's the subject of [GS1 QR Code vs. regular QR code](/gs1-digital-link/gs1-qr-code-vs-regular-qr-code).

## Who's behind it

GS1 is the not-for-profit standards organization that already runs the world's retail identification system — if you have a GTIN, you're already a member of this ecosystem. Digital Link is GS1's official standard for web-enabling those identifiers, with a published [URI syntax specification](https://ref.gs1.org/standards/digital-link/uri-syntax/) (currently version 1.4.0), a resolver standard, and open conformance test suites.

The standard itself was co-chaired by Dominique Guinard, whose company EVRYTHNG (acquired by Digimarc in 2022) built early tooling and ran the first large deployments. This is not a vendor's proprietary format wearing a standards costume — it's governed by the same body whose barcodes your retail buyers already require.

## Where it's live today

This has moved well past whitepapers:

- **Tesco (UK).** After two years of pilots with GS1 UK, Tesco converted its entire own-label core sausage range to QR codes powered by GS1 in April 2026 — the first UK supermarket to transition a full range.
- **MOWI (Norway/global).** The leading Atlantic salmon provider ran the first mass-scale Digital Link implementation, as Guinard describes: "We had the chance to deploy the first mass-scale implementation of GS1 Digital Link with MOWI, the leading provider of Atlantic salmon."
- **FrieslandCampina (Netherlands).** The dairy giant serialized baby formula at the individual-product level — hundreds of thousands of units — for its TrackEasy provenance app, billed at launch as the world's largest Digital Link deployment.

> "Tesco moving to QR codes powered by GS1 across an entire range marks a significant step forward for UK retail."
>
> — Anne Godfrey, CEO, GS1 UK, via [GS1 UK](https://www.gs1uk.org/insights/news/Tesco-becomes-the-first-UK-supermarket-to-transition-an-entire-product-range-to-QR-codes-powered-by-GS1)

Behind these headline deployments sits an industry-wide transition: GS1's Sunrise 2027 initiative aims to have retail point-of-sale systems in 48+ countries scanning 2D barcodes by the end of 2027, with dual-marking (traditional barcode plus 2D code side by side) recommended during the changeover. The full picture is in [Sunrise 2027, explained](/gs1-digital-link/sunrise-2027-explained).

## What this means for your brand

Three practical implications:

1. **Your pack becomes an addressable channel.** Every unit you print carries a URL you control and can re-point after printing — at the product, batch, or even serial level.
2. **The transition is already scheduled.** Retail scanning infrastructure is being upgraded around Sunrise 2027 whether you participate or not. Early movers like Tesco are setting supplier expectations now.
3. **You'll only do this artwork change once — do it right.** Getting the URI syntax, print quality, and resolver setup correct the first time avoids reprints. The [implementation roadmap](/gs1-digital-link/gs1-digital-link-implementation-roadmap) walks through the sequence.

## Bottom line

GS1 Digital Link takes the GTIN you already own and wraps it in a web address, so one QR code can serve the checkout, the consumer, and the regulator at once. It's an open GS1 standard, already live at Tesco, MOWI, and FrieslandCampina, and it's the data layer underneath the industry's 2D barcode transition. For CPG marketers, it converts packaging from a static label into an owned digital channel — one you should understand before the artwork deadline arrives.
