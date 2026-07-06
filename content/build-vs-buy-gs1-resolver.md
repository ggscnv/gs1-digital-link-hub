---
title: "Build vs. Buy: Your GS1 Resolver Decision"
description: "You don't need a resolver for Sunrise 2027 POS compliance. Here's when you do, what GS1's open-source option really costs, and what to demand in an RFP."
category: implementation
order: 32
updated: "2026-07-06"
takeaways:
  - "A resolver is not required for Sunrise 2027 point-of-sale compliance — you need one only for scan analytics, the ability to change destinations after printing, and serving different audiences from one code."
  - "GS1's open-source Resolver CE is explicitly not maintained or supported by GS1, and its v3 upgrade broke production links for at least one operator by returning raw linkset JSON instead of redirecting."
  - "If you build, you own uptime for every printed code: when your resolver goes down, every QR code pointing at it stops working, on packaging you cannot recall."
  - "Whether you build or buy, the printed URIs must use a domain you own — id.yourbrand.com — because a vendor-owned domain makes reprinting packaging the exit cost of switching providers."
  - "Digimarc's own RFP guidance tells buyers to demand ownership of their scan data, GS1-conformant resolver functionality, and their own company domain in every Digital Link web address."
faq:
  - q: "Do I need a GS1 resolver to comply with Sunrise 2027?"
    a: "No. Sunrise 2027 is about retail scanners reading a 2D barcode at checkout, and the GTIN inside the code handles that. A resolver only matters when the code is scanned by a phone and a browser follows the URI. You need one for analytics, post-print flexibility, and multi-audience content — not for the checkout lane."
  - q: "Is GS1's open-source resolver production-ready?"
    a: "Treat it as a reference implementation, not a product. The README states it is not maintained or supported by GS1, and the v2.6-to-v3.0 upgrade broke production links for at least one operator, returning raw linkset JSON with HTTP 300 instead of redirecting. If you deploy it, you own hosting, monitoring, upgrades, and regression testing for every printed code."
  - q: "What should go in a resolver RFP?"
    a: "Demand contractual export and ownership of your scan data, GS1-conformant resolver behavior — including the /.well-known/gs1resolver description file and correct linkType handling — resolution on your own subdomain, bulk APIs for link management, published uptime SLAs, and a documented exit path. Digimarc's own buyer guidance says to verify GS1 Web URI syntax support and use your company's domain, not the provider's."
  - q: "What happens to my QR codes if I switch resolver vendors?"
    a: "If your printed URIs use your own subdomain, nothing — you re-point DNS or redirect traffic to the new provider and every code in the field keeps resolving. If the URIs use the vendor's domain, the codes are physically bound to that vendor, and leaving means reprinting packaging that may sit in warehouses and on shelves for years."
  - q: "Can I start without any resolver and add one later?"
    a: "Yes, if you print URIs on your own subdomain. Point the subdomain at a simple redirect or product page today; when you later need analytics, batch-level content, or linkType routing, stand up or subscribe to a resolver behind the same domain. The printed codes never change — that is the whole point of owning the domain."
---

Here is the fact that reframes this whole decision: you do not need a resolver to be ready for Sunrise 2027. Point-of-sale scanners read the GTIN out of the QR code itself and never touch the web. A resolver matters for everything *after* checkout compliance — scan analytics, changing destinations after printing, and serving shoppers, regulators, and recyclers different content from the same code.

So the build-vs-buy question is really: how much do you want those capabilities, and who should carry the operational risk of a URL that is printed on millions of packages?

## What a resolver actually does

A GS1-conformant resolver receives a Digital Link URI like:

```text
https://id.yourbrand.com/01/09506000134352/10/LOT2607
```

and decides where to send the request — a consumer page, a recall notice, a recycling guide — based on the identifiers in the path and an optional `linkType` parameter. The [resolver standard](https://ref.gs1.org/standards/resolver/) requires conformant resolvers to publish a description file at `/.well-known/gs1resolver`, to redirect immediately to a matching resource, and to return a full linkset (per RFC 9264) when asked via `linkType=linkset`. Conformance is tiered from L0 (basic redirect) up to L3 (compressed-URI support). For the deeper mechanics, see [GS1 resolvers, explained](/gs1-digital-link/gs1-resolvers-explained).

If all you want is "every scan goes to one product page," a web server with a redirect rule on your own subdomain does that. The resolver earns its keep when you need batch-aware fallback, multi-audience routing, or per-code analytics.

Multi-audience routing is becoming the decisive one. EU wine e-label rules already prohibit marketing content behind the compliance QR code, and Digital Product Passport requirements point the same direction: one printed code that must show a regulator compliance data, a recycler sorting guidance, and a shopper the brand experience. `linkType`-based resolution is how a single code serves all three without printing three codes — and that is resolver functionality by definition, whether you build it or rent it.

## The build path: what you're really signing up for

GS1 publishes an open-source reference implementation, [GS1 Digital Link Resolver CE](https://github.com/gs1/GS1_DigitalLink_Resolver_CE), rewritten in Python 3.10 as of v3.0. Two things should calibrate your expectations.

First, GS1's own README states the software is **not maintained or supported by GS1**. It is a community edition in the literal sense: file an issue and you may wait indefinitely.

Second, the project has real production scars. In [issue #97](https://github.com/gs1/GS1_DigitalLink_Resolver_CE/issues/97), an operator upgraded from v2.6 to v3.0 and their live links — printed codes resolving through `id.ibn.link` — stopped redirecting. Instead of sending shoppers to the configured product page, v3 returned raw linkset JSON with an HTTP 300. That is a resolver doing exactly the wrong thing for a consumer holding a phone in a store aisle.

The surrounding toolchain has rotted, too:

> "digital-link.js depends on an outdated version of the apglib library, which no longer works in modern JavaScript environments."
>
> — kelkes, via [GitHub, gs1/GS1DigitalLinkToolkit.js issue #3](https://github.com/gs1/GS1DigitalLinkToolkit.js/issues/3)

That issue — a hard `TypeError` under Node 18+, Vite, and Webpack 5 — was opened in November 2025 and sits unanswered, alongside an open parser bug where AI 37 greedily swallows every subsequent field. If your engineers build on the official JS toolkits, budget time to patch them.

And the structural risk is the one no patch fixes: **you own uptime for every printed code.** If your self-hosted resolver goes down, every QR code pointing at it becomes non-functional — on packaging you cannot recall. That is a 24/7 SRE commitment attached to a marketing asset.

Build makes sense when you have a platform engineering team, unusual routing or data-residency requirements, and the volume to justify owning the stack. Even then, treat Resolver CE as a starting point you fork and harden — pin versions, build a regression suite around your live links before any upgrade, and put the same monitoring on it that you'd put on your checkout. The GitHub issue #97 pattern — upgrade, then discover in production that shoppers see JSON — is exactly what that regression suite exists to prevent.

## The buy path: managed platforms

The vendor market is real and has enterprise-scale deployments behind it. Digimarc (which acquired EVRYTHNG, whose co-founder co-chaired the Digital Link standard) cites deployments with Unilever, Reckitt, AstraZeneca, and Mowi. Kezzler ran what was billed in 2020 as the largest Digital Link deployment, serializing FrieslandCampina baby formula:

> "The Kezzler technology makes it easy to digitize hundreds of thousands of individual products with a GS1 Digital Link code."
>
> — Rob Van Stek, FrieslandCampina, via [Kezzler](https://kezzler.com/news/dutch-company-to-implement-the-new-gs1-digital-link-standard/)

Scantrust and Qliktag round out the enterprise options — Scantrust with bulk e-label QR generation, Qliktag with resolver hosting plus validation and registration against the GS1 Registry Platform. You are buying managed infrastructure, dashboards, APIs, and someone else's pager.

The risk on this path is lock-in, and the vendors themselves will tell you where it hides:

> "Your GS1 Digital Link web addresses should use your company's domain, not a service provider's."
>
> — Digimarc, "Ready for 2D Codes and GS1 Digital Link? 5 Key Considerations for Your RFP," via [Digimarc](https://www.digimarc.com/blog/ready-2d-codes-and-gs1-digital-link-5-key-considerations-your-rfp)

When the exit cost of a vendor relationship is reprinting packaging, you have no negotiating leverage at renewal. Digimarc's RFP guidance is blunt on the rest, too: buy a product identity platform, not a QR generator; own your scan data; and verify actual GS1 Web URI syntax support and GS1-conformant resolver functionality — not a vendor's proprietary approximation.

## Your RFP checklist

- **Domain:** resolution runs on *your* subdomain (`id.yourbrand.com`); vendor is behind a CNAME you control.
- **Data:** scan data is contractually yours, with full export and no rebuy-your-own-analytics clauses.
- **Conformance:** `/.well-known/gs1resolver` published; correct `linkType` redirect and linkset behavior; passes the [GS1 resolver conformance test suite](https://github.com/gs1/GS1DL-resolver-testsuite).
- **Operations:** published uptime SLA, status page, bulk link-management APIs.
- **Exit:** documented offboarding — link data export plus DNS handover, tested before you sign.

## Decision matrix

| Your situation | Recommendation |
|---|---|
| Small brand, few SKUs, goal is Sunrise 2027 readiness | **Neither yet.** Print URIs on your own subdomain pointed at product pages; add a resolver when you need one. |
| Mid-size CPG, wants scan analytics and post-print flexibility | **Buy**, on your own subdomain, using the RFP checklist above. |
| Enterprise with serialization, anti-counterfeit, or DPP requirements | **Buy** an enterprise platform (Digimarc, Kezzler, Scantrust, Qliktag class), with conformance testing in the contract. |
| Enterprise with a platform engineering org and unusual requirements | **Build**, treating Resolver CE as a starting point you fork, harden, and own — not software you install. |

Whichever row you land in, sequence the decision inside your broader rollout — it's Decision 2 of the four in the [90-day roadmap](/gs1-digital-link/gs1-digital-link-implementation-roadmap).

## The one rule that keeps every option open

Print `https://id.yourbrand.com/...` on the pack. That single choice makes build-vs-buy reversible: start with a redirect, buy a platform later, switch platforms after that, even insource eventually — all without touching artwork. It is also what preserves your ability to [change scan destinations after printing](/gs1-digital-link/iterating-qr-destinations-after-print), which is most of the commercial value of a resolver in the first place.

## Bottom line

Sunrise 2027 doesn't force this decision — your appetite for analytics and flexibility does. Building means forking an explicitly unsupported codebase with documented production regressions and owning uptime for every code in the field. Buying means a real market of proven platforms, if you demand your own domain, your own data, and verified GS1 conformance in the contract. Make the domain decision first; it's the one you can't undo after the presses run.
