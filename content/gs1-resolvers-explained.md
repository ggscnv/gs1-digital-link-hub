---
title: "GS1 Resolvers: One QR Code for Shoppers, Retailers & Regulators"
description: "What a GS1 resolver does: linkType routing, conformance levels L0–L3, the well-known file, and why one QR code can serve shoppers, retailers, and regulators."
category: standard
order: 13
updated: "2026-07-06"
takeaways:
  - "A GS1 resolver is the HTTP redirect service behind your Digital Link domain that decides, per scan, which destination to serve — it is routing infrastructure, not a landing page."
  - "The linkType mechanism lets one printed QR code serve different audiences: a resolver redirects each request to the resource matching the requested link type, such as gs1:pip for product information."
  - "Every GS1-Conformant Resolver must publish a Resolver Description File at /.well-known/gs1resolver — its presence or absence is the conformance test."
  - "Resolver conformance runs from L0 (basic redirect) through L1 (content negotiation) and L2 (full linkset API) to L3 (compressed-URI support)."
  - "EU wine e-label rules prohibit marketing content and user tracking behind the compliance QR, making linkType-based separation of consumer and regulatory content a legal necessity, not a nice-to-have."
faq:
  - q: "What is a GS1 resolver in simple terms?"
    a: "It's the traffic controller behind the domain in your GS1 Digital Link URI. When someone scans your QR code, the resolver reads the identifiers in the URL — GTIN, batch, serial — plus context like the requested link type, and issues an HTTP redirect to the right destination: a product page for a shopper, structured data for a business system, a compliance record for a regulator."
  - q: "Do I need my own resolver to comply with Sunrise 2027?"
    a: "No. POS scanning works off the identifiers embedded in the URI itself, so a branded resolver is not required for checkout. You need one (built or bought) when you want the web side to be real: batch-specific content, audience-specific routing via linkType, scan analytics, and the ability to change destinations after printing. Without a resolver, your Digital Link URI is just a static URL wearing a standard's syntax."
  - q: "What is a linkType?"
    a: "A linkType is a standardized label describing what kind of resource a link points to — gs1:pip for a product information page, and other types for instructions, recycling info, and so on. A resolver stores multiple links per product and redirects each scan to the one matching the requested linkType, defaulting sensibly when none is specified. That's the mechanism that lets one code serve many audiences."
  - q: "What is the /.well-known/gs1resolver file?"
    a: "It's a Resolver Description File that every GS1-Conformant Resolver must publish at the path /.well-known/gs1resolver on its domain. It describes the resolver's capabilities to machines that query it. Per the GS1 Resolver standard, publishing it is mandatory — its presence or absence is effectively the first conformance test your infrastructure will face."
  - q: "What happens if someone scans a serialized code but I only have batch-level content?"
    a: "A well-configured resolver falls back gracefully: no match at serial level, try the batch level; no batch content, serve the product level. This fallback chain is exactly what teams get wrong when they point GS1-syntax URIs at a static page — every scan lands on the same content regardless of batch or serial, and the extra data you paid to encode does nothing."
  - q: "Can I just point my Digital Link QR codes at id.gs1.org?"
    a: "You can — GS1's global resolver at id.gs1.org is designed for it and enforces brand-owner approval of links. But vendor guidance, including from Digimarc, is to resolve through a domain you own, like id.yourbrand.com. Your domain is printed on packaging permanently; owning it means you can switch providers by re-pointing DNS instead of reprinting packs."
---

Print a GS1 Digital Link QR code on a million packs and you've made a promise: that the URL inside it will do the right thing for whoever scans it — a shopper in aisle five, a retailer's till, a regulator with a checklist. The thing that keeps that promise is a resolver. It's the least visible part of the stack and the part most implementations get wrong.

Here's what a resolver actually does, the conformance rules that define one, and why marketers — not just IT — need to care.

## The redirect brain behind your domain

A resolver is an HTTP service that sits at your Digital Link domain and makes routing decisions. When a scan hits:

```
https://id.example.com/01/09506000134352/10/ABC123
```

the resolver parses the identifiers — GTIN `09506000134352`, batch `ABC123` — looks up the links registered for that product, and answers with a redirect to the most appropriate one. It stores no product content itself. It's a switchboard: identifiers in, destination out.

That indirection is the whole value. The URL on the pack never changes; what it points to can change every day. And it's what makes a barcode behave like a web citizen:

> "That is the beauty of the new GS1 Digital Link, it blurs the line between off and online information."
>
> — Frits van den Bos, Innovation Manager, GS1 Netherlands, via [Kezzler](https://kezzler.com/news/dutch-company-to-implement-the-new-gs1-digital-link-standard/)

If you need a refresher on what's inside those URLs, start with the [URI syntax guide](/gs1-digital-link/gs1-digital-link-uri-syntax).

## linkType: one code, many destinations

The routing key is `linkType`. For each product, a resolver stores multiple links, each labeled with a standardized type — `gs1:pip` for a product information page, other types for recipes, recycling instructions, regulatory documents, and so on.

Per the [GS1 Resolver standard](https://ref.gs1.org/standards/resolver/) (v1.1.0, February 2024), the behavior is precise:

- A request with a `linkType` parameter **shall** be redirected immediately to a matching resource.
- A request with `linkType=linkset` — or the header `Accept: application/linkset+json` — **shall** receive the full set of available links, structured per RFC 9264, instead of a redirect.

So a shopper's default scan redirects to your product experience. A retailer's system requests the linkset and machine-reads every available resource. A recycling app requests the recycling linkType. One printed code, and each audience pulls the thread it needs.

## The conformance file and the L0–L3 ladder

How do you know a resolver is actually a resolver? The standard gives a concrete test: every GS1-Conformant Resolver **shall** publish a Resolver Description File at:

```
https://id.example.com/.well-known/gs1resolver
```

Its presence or absence is the conformance check. If your vendor claims GS1 conformance, fetching that path takes ten seconds and settles the question — GS1 also publishes an [open-source test suite](https://github.com/gs1/GS1DL-resolver-testsuite) for the rest.

Capability comes in levels:

| Level | Capability |
|---|---|
| L0 | Basic HTTP redirect |
| L1 | Content negotiation (language, context) |
| L2 | Full linkset API |
| L3 | Compressed-URI support |

L0 gets a shopper to a page. L2 is where the multi-audience story becomes real, because machines can enumerate your links. Put the level question in every vendor RFP.

## Whose domain? Yours.

GS1 operates its own global resolver at id.gs1.org:

> "operates under strict rules to ensure that any links returned are approved by the brand owner"
>
> — GS1, Digital Link developer documentation, via [GS1 DigitalLinkDocs](https://gs1.github.io/DigitalLinkDocs/)

It's legitimate infrastructure. But the domain in your URI gets printed on packaging — permanently. The strongest vendor-neutral advice in the ecosystem, ironically articulated best by a vendor, is about exactly this:

> "your GS1 Digital Link web addresses should use your company's domain, not a service provider's"
>
> — Digimarc, RFP guidance, via [Digimarc](https://www.digimarc.com/blog/ready-2d-codes-and-gs1-digital-link-5-key-considerations-your-rfp)

Resolve through `id.yourbrand.com` and you can change resolver vendors by re-pointing DNS. Resolve through a provider's domain and switching vendors means reprinting packaging — lock-in at the packaging level. The full decision tree lives in [build vs. buy for GS1 resolvers](/gs1-digital-link/build-vs-buy-gs1-resolver).

## The resolver misunderstanding

The most common failure pattern in the field isn't a broken resolver — it's no resolver at all. Teams adopt the Digital Link URI syntax, then point the domain at a static landing page. Every scan, every batch, every serial: same page.

This wastes exactly the data you paid to encode. A proper resolver falls back intelligently — serial-level content if you have it, else batch-level, else product-level. A static page has no fallback chain because it has no logic. The pack says "this URL knows what batch you're holding"; the website says "here's our brand homepage." Shoppers notice, and the batch-level use cases — recall status, freshness content, [connected experiences](/gs1-digital-link/connected-packaging-experiences) — quietly never ship.

If your Digital Link project has a line item for QR design and none for resolution logic, this is your gap.

## Resolvers are real infrastructure — treat them like it

Evidence that this layer needs genuine operational care: in 2024, an implementer running GS1's open-source Resolver Community Edition upgraded from v2.6 to v3.0 and watched production links break. Codes that should have redirected to the configured `gs1:pip` default link — with language matching — instead returned raw linkset JSON with an HTTP 300 status ([Resolver CE issue #97](https://github.com/gs1/GS1_DigitalLink_Resolver_CE/issues/97)). Shoppers scanning live packaging would have seen a screen of JSON.

Notable details: the software was GS1's own reference implementation, which GS1 explicitly does not maintain or support as a production service, and the regression shipped in a major rewrite. The lesson isn't that open source is bad — it's that the resolver is uptime-critical infrastructure with your packaging's permanent URLs pointed at it. Version upgrades need staging environments and scan tests, the same discipline you'd apply to your e-commerce checkout.

## Why marketers specifically should care

Because linkType is a marketing capability wearing infrastructure clothes. One code serving many audiences is what makes several of your roadmap items possible at all:

- **Consumer experience and compliance content can't always share a page.** EU wine e-label rules, in force since December 2023, require nutrition and ingredient information behind the QR code and **prohibit marketing content and user tracking** in that compliance view. A resolver that routes regulatory linkTypes to a clean e-label and default scans to your brand experience is how you satisfy both — with one printed code. More in [regulations driving 2D barcodes](/gs1-digital-link/regulations-driving-2d-barcodes).
- **Digital Product Passports will formalize audience tiers.** Regulator view, recycler view, consumer view — tiered access to product data is the DPP model, and linkType-based resolution is the mature standard for delivering it.
- **You can change your mind after printing.** Campaign over? Re-point the default link. Recall on batch 24A007? Route that batch's scans to the notice. The pack is immutable; the resolver isn't.

## Bottom line

A resolver is the redirect brain that turns a Digital Link URI from a fancy URL into routable infrastructure: linkType decides which audience gets what, `/.well-known/gs1resolver` proves conformance, and L0–L3 describes how capable the brain is. The two failure modes to design against are doing too little — a static page with no fallback logic — and caring too little, because resolver regressions have already burned production deployments. Put it on a domain you own, demand the conformance file from any vendor, and treat it like the checkout-grade infrastructure it is.
