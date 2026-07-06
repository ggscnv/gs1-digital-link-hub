---
title: "Printing GS1 QR Codes That Actually Scan: Field-Tested Specs"
description: "Print specs from two years of Tesco and GS1 UK pilots: ink modulation, line speed, substrate choice, URI length, and dual-marking rules that survive the press."
category: implementation
order: 33
updated: "2026-07-06"
takeaways:
  - "Modulation — ink bleeding into the white modules of the code — was the most common print defect across two years of Tesco and GS1 UK QR pilots, driven by line speed, X-dimension, DPI, and heat."
  - "Line speed is non-negotiable in real production: Tesco's milk lines run at 200 units per minute, and suppliers are not allowed to slow down to improve QR print quality."
  - "Substrate largely decides your difficulty: paper and glued labels print reliably, while flow wrap and translucent films distort codes through reflectance and product show-through."
  - "Every character you add to the URI increases module density, and denser codes are harder to print and scan — so short domains and short paths are a print-quality decision, not just a style choice."
  - "A code that scans on your phone can still fail at the checkout scanner, and a bad code in the field costs millions in reprints and lost time."
faq:
  - q: "What is modulation and why does it matter for GS1 QR codes?"
    a: "Modulation is the loss of contrast between dark and light modules, typically when ink bleeds into the white cells of the code. It was the most common defect in the Tesco/GS1 UK pilots. Verifiers grade it as part of ISO/IEC 15415, and a code with poor modulation may scan on a forgiving phone camera yet fail on a fixed retail scanner."
  - q: "Which packaging substrates are hardest for QR codes?"
    a: "Flow wrap and flexible translucent films are the worst: the film's reflectance and the product visible through it distort the code, and the material moves during printing. Paper, and glued labels applied after printing, are the most reliable. If your pilot SKU is on flow wrap, consider a printed label or choose a different first SKU."
  - q: "Does the length of the Digital Link URI really affect scanning?"
    a: "Yes, directly. More characters mean more modules in the same printed area, so each module gets smaller and more vulnerable to ink gain, press variation, and low-resolution printing. The Tesco pilots' advice was to keep the URI short: short domain, 14-digit GTIN, only the qualifiers you need, and exact YYMMDD dates."
  - q: "Why does a code that scans on my phone fail at the point of sale?"
    a: "Phone cameras take a high-resolution image, autofocus, and retry aggressively, so they forgive defects. Fixed POS scanners read at speed, at fixed distances and angles, under store lighting, and get one brief pass as the product moves. That gap is why GS1 insists on verification with retail hardware, not phone testing alone."
  - q: "Can I print serialized GS1 QR codes with flexo or offset presses?"
    a: "No. Flexo and offset print from fixed plates, so every impression is identical — fine for static codes where the whole batch shares one URI. Unique-per-unit serialized codes require digital printing or a hybrid press with an inline digital station, which changes both your unit economics and your choice of converters."
  - q: "Where should the QR code and the UPC go during dual-marking?"
    a: "On the same panel, near each other, each with its own quiet zone, and never split across opposite sides of the pack. A checkout operator gets one presentation of the product; if the 2D code fails, the linear barcode must be in the same field of view. Keep both away from seams, folds, and curvature."
---

Tesco and GS1 UK spent two years piloting QR codes on live production lines before converting a single product range — and most of what they learned was about print, not software. The failures were physical: ink, speed, film, and module size. This is the spec sheet those pilots wrote the hard way.

The stakes, from the person running GS1 UK's QR programme:

> "It's millions of pounds that are lost, hundreds of hours added."
>
> — Roshni Shah, Engagement Manager, QR Programme, GS1 UK, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

## Modulation: the #1 defect

Across the pilots, the most common defect was **modulation** — ink bleeding into the white modules until the scanner can't reliably tell dark cells from light ones. It is the product of four interacting variables: line speed, X-dimension (module size), print DPI, and heat.

The practical consequences:

- **Don't shrink the code to fit the artwork.** A smaller code means smaller modules, and smaller modules drown faster in ink gain. Fix the layout, not the X-dimension.
- **Match module size to press resolution.** Each module must map cleanly onto whole printer dots; fractional-dot modules produce ragged edges that grade poorly.
- **Treat heat as a print variable.** Dryers and hot substrates change how ink spreads. A code that grades A on a cold proof can fail on a hot line.
- **Grade, don't eyeball.** Modulation is invisible to a casual look and often invisible to a phone scan. It shows up in ISO verification — which is where you want to find it, not at a checkout.

## Line speed is non-negotiable

The single most clarifying constraint from the pilots: production does not slow down for your QR code.

> "We absolutely cannot allow our suppliers to reduce their line speed."
>
> — Sophie Christie, Supplier Enablement Lead, Tesco Quality Team, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

Context: Tesco's milk lines run at roughly 200 units per minute. Every print-quality target you set has to be achievable at full speed, because the alternative — slowing filling lines to get prettier codes — is commercially off the table. Design your code (size, placement, print method) for the line's real speed, then verify samples pulled from the line running at that speed. Proofs printed slowly on a bench tell you almost nothing.

## Substrate hierarchy: know your difficulty level

The pilots produced a clear ranking of how substrates behave:

| Difficulty | Substrate | Why |
|---|---|---|
| Easiest | Paper, board | Absorbs ink predictably, flat, opaque |
| Easy | Glued labels (incl. wet-glue bottle labels) | Printed flat offline, applied after; quality controlled at the label printer |
| Hard | Direct print on curved or flexible surfaces | Distortion, variable ink behavior |
| Hardest | Flow wrap, translucent flexible film | Reflectance off the film plus the product visible through it distort the code; material stretches and moves |

If your target SKU lives in flow wrap, you have two honest options: put the code on an opaque printed label zone, or pilot on a different SKU first. Fighting the hardest substrate on your first attempt is how pilots die.

## The density budget: URI length, X-dimension, quiet zone

Every character in the Digital Link URI adds data, and more data means more modules packed into the same square. Denser codes need either a bigger footprint (which packaging teams will fight — QR codes already take up, in Tesco's words, "quite a lot of important real estate on pack") or smaller modules (which modulation eats).

So URI length is a print-quality decision:

```text
Good:  https://id.yb.co/01/09506000134352
OK:    https://id.yourbrand.com/01/09506000134352/10/LOT2607
Risky: https://products.yourbrandmarketing.com/catalog/01/09506000134352/10/LOT2607?17=270413&utm_source=pack
```

Use the shortest domain you own, carry only the qualifiers the use case needs, and keep dates in exact YYMMDD form. GS1 also defines a [compression scheme](https://ref.gs1.org/standards/digital-link/compression/) that shortens URIs losslessly, but pilot guidance favors keeping URIs short and uncompressed where possible. Get the syntax itself right first — padding, qualifier order, attribute placement — per the [URI syntax guide](/gs1-digital-link/gs1-digital-link-uri-syntax).

Once the data side of the density budget is fixed, spend the physical side deliberately. Treat these as one interacting system, not separate checkboxes:

- **X-dimension:** the width of one module. Set it from your scanning environment's minimum and your press's real resolution, then hold it constant across the SKU's artwork variants.
- **DPI:** module edges must land on whole dots. Verify the code is generated at final size, not scaled in the layout file — scaling a QR in artwork software is a classic way to create fractional-dot modules.
- **Heat and ink:** characterize ink gain on your actual line at actual temperature, then compensate in prepress (slightly leaner dark modules) rather than hoping.
- **Quiet zone:** the clear margin around the symbol is part of the symbol. Artwork elements, pack seams, and fold lines that intrude into the quiet zone cause failures that no amount of print quality fixes. Lock the quiet zone in the artwork template so designers can't crowd it.

## Your phone is not a verifier

The most repeated lesson of the entire programme:

> "Just because you can scan it with your phone doesn't mean it'll scan at point of sale."
>
> — Phil Archer, Web Solutions Director, GS1, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

Phones autofocus, capture high-resolution images, and retry until they succeed. A fixed retail scanner gets one fast pass at a moving product under store lighting. The pilots also exposed a gap between offline ISO/IEC 15415 grading (accurate, but sampled) and inline real-time inspection systems (every unit, but not certified graders). You need both, plus scans on actual POS hardware — the full protocol is in [the pre-press verification checklist](/gs1-digital-link/testing-verification-gs1-qr).

## Dual-marking placement rules

During the Sunrise 2027 transition you'll carry both the linear barcode and the 2D code. Placement rules that survive contact with a checkout:

- **Same panel, near each other.** Never put the 2D code and the UPC on opposite panels — the operator presents the pack once, and the fallback code must be in the same field of view.
- **Separate quiet zones**, with enough gap that a scanner doesn't try to read both at once.
- **Flat, low-distortion real estate** — away from seams, folds, crimps, and tight curvature.
- **Consistent placement across the range**, so store staff and shoppers learn where to look.

If you're weighing QR against GS1 DataMatrix for the 2D symbol itself, the trade-offs are covered in [QR code vs. GS1 DataMatrix](/gs1-digital-link/qr-code-vs-gs1-datamatrix).

## Static vs. serialized changes your press

One late-breaking constraint that ambushes packaging teams: **static** codes (one URI per SKU or per batch) print fine from flexo or offset plates, because every impression is identical. **Serialized** codes — unique per unit — cannot come off a fixed plate. They force digital printing or hybrid presses with inline digital stations, which changes cost per unit, converter selection, and line integration. Decide static vs. serialized before you brief artwork, not after.

## Bottom line

Print is where GS1 QR projects succeed or fail. Control modulation by sizing modules for your press and your line's real speed; pick the friendliest substrate you can; keep the URI short because density is the enemy; protect the quiet zone; dual-mark on the same panel; and never sign off a code because a phone read it. Tesco's two years of pilots bought these lessons at production scale — take them for free, and verify at full line speed before you commit a single pallet.
