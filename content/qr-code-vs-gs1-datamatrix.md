---
title: "QR Code vs. GS1 DataMatrix: Choosing Your 2D Carrier"
description: "QR code or GS1 DataMatrix? Compare the two Sunrise 2027 carriers on size, phone scannability, POS support, and consumer engagement — and pick by category."
category: standard
order: 14
updated: "2026-07-06"
takeaways:
  - "Both the QR code carrying a GS1 Digital Link URI and the GS1 DataMatrix are approved 2D carriers for Sunrise 2027, the initiative to make retail POS in 48+ countries 2D-capable by end of 2027."
  - "A QR code with a Digital Link URI opens a web page from any native phone camera; a GS1 DataMatrix encodes element strings that phone cameras do not act on by default."
  - "GS1 DataMatrix offers a smaller printed footprint for the same data and is the established carrier in healthcare and regulated industries."
  - "Phone-scannability does not guarantee POS-scannability — the two are different tests, performed by different hardware, against different tolerances."
  - "During the transition, GS1 recommends dual-marking — the legacy UPC/EAN alongside the 2D code — which costs real pack real estate until 2D-only packs become viable."
faq:
  - q: "Are both QR codes and GS1 DataMatrix acceptable for Sunrise 2027?"
    a: "Yes. Sunrise 2027 — the GS1-led initiative for retail POS worldwide to scan 2D barcodes by the end of 2027 — approves both the GS1 DataMatrix and the QR code carrying a GS1 Digital Link URI. Which one you choose depends on whether consumer engagement via phone cameras matters for your category, not on POS acceptance."
  - q: "Can shoppers scan a GS1 DataMatrix with their phone?"
    a: "Not usefully, by default. A GS1 DataMatrix encodes GS1 element strings — structured identifiers, not a web address — so a native phone camera either ignores it or shows raw data with nothing to open. Specialized scanning apps can parse it, but ordinary consumers won't have them. If you want a scan to open a web experience, you need a QR code carrying a Digital Link URI."
  - q: "Why would anyone choose GS1 DataMatrix over a QR code?"
    a: "Footprint and heritage. DataMatrix encodes the same identifiers in a smaller printed area, which matters on tiny packs like vials, cosmetics, and single-serve formats. It is also the established carrier in healthcare and other regulated supply chains, so packaging lines, verification tooling, and trading-partner processes in those industries are already built around it."
  - q: "Do I still need the regular UPC/EAN barcode on my pack?"
    a: "For now, yes. Until every checkout lane in every market you sell in reliably scans 2D, GS1 recommends dual-marking: the legacy linear barcode alongside your 2D code. That consumes noticeable pack real estate — a cost Tesco's supplier team has called out explicitly — and it is temporary, but 'temporary' here means until retailer POS readiness catches up, not next quarter."
  - q: "If my QR code scans fine on my phone, will it work at checkout?"
    a: "Not necessarily — this is one of the most common false confidences in 2D migration. Phone cameras are forgiving; POS scanners test print quality, size, and contrast against tighter tolerances at speed. GS1's Phil Archer puts it plainly: just because you can scan it with your phone doesn't mean it'll scan at point of sale. Verify with ISO-graded equipment before print runs."
  - q: "Can I put both a QR code and a GS1 DataMatrix on the same pack?"
    a: "You can, but you rarely should. Multiple 2D codes confuse both shoppers and checkout operators about which code to scan, and they compound the pack real-estate problem that dual-marking already creates. Pick one 2D carrier based on your category's needs; use the QR + Digital Link route if consumer engagement is part of the business case."
---

By the end of 2027, retail checkouts in dozens of countries are expected to scan 2D barcodes — and you have exactly two GS1-approved ways to put one on a consumer pack: a QR code carrying a GS1 Digital Link URI, or a GS1 DataMatrix. They encode the same identifiers and both satisfy the retail transition. They differ on almost everything a marketer cares about.

Here's the comparison that actually decides it, with the field lessons from two years of live retail pilots.

## Two carriers, one deadline

[Sunrise 2027](/gs1-digital-link/sunrise-2027-explained) is the global initiative to get retail point-of-sale in 48+ countries scanning 2D barcodes by the end of 2027, with pilots running in countries representing 88% of world GDP and 60+ major retailers — Walmart, Kroger, Woolworths among them — testing 2D at checkout. It's an industry migration, not a legal mandate, and it blesses two carriers for general retail: GS1 DataMatrix, and QR codes carrying GS1 Digital Link URIs.

Both hold the same GS1 data — GTIN, batch, expiry. The fork in the road is what happens *outside* the checkout lane. The whole reason 2D exists is a gap the linear barcode never closed:

> "the barcode has two major shortcomings. Unlike QR codes or NFC tags, barcodes are not scannable nor readable by consumers via a smartphone"
>
> — Dominique Guinard, co-chair of the GS1 Digital Link standard, via [Medium](https://domguinard.medium.com/upgrading-the-barcode-to-the-web-gs1-digital-link-turns-five-379382d59cee)

Only one of the two 2D carriers actually closes that gap for consumers.

## What each carrier actually is

**QR code + Digital Link URI.** The familiar square symbol, encoding a structured web address like `https://id.example.com/01/09506000134352/10/ABC123`. Because the payload is a URL, any native phone camera scans it and opens a web experience — no app required. Because the URL follows the [GS1 Digital Link syntax](/gs1-digital-link/gs1-digital-link-uri-syntax), POS systems and supply-chain software extract the GTIN and batch from the same scan. (A QR code with a plain marketing URL does *not* qualify — see [GS1 QR vs. regular QR](/gs1-digital-link/gs1-qr-code-vs-regular-qr-code).)

**GS1 DataMatrix.** A compact 2D symbol encoding GS1 element strings — the identifiers directly, with no web address. It packs the same data into a smaller printed footprint and has a long heritage in healthcare and regulated supply chains, where it's been the workhorse carrier for serialized medicines and medical devices. Scan it with a phone camera and, by default, nothing consumer-useful happens: there's no URL to open.

That's the essential asymmetry. DataMatrix is a data carrier. QR + Digital Link is a data carrier *and* a consumer touchpoint.

## The phone test and the POS test are different tests

A subtlety that has burned real projects in both directions:

> "Just because you can scan it with your phone doesn't mean it'll scan at point of sale"
>
> — Phil Archer, Web Solutions Director, GS1, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

Phone cameras are remarkably tolerant of small, dense, or slightly degraded codes. POS scanners grade against tighter tolerances at conveyor speed. Two years of GS1 UK and Tesco pilots found modulation — ink bleeding into the white modules — to be the most common print defect, driven by line speed, module size, DPI, and heat; substrates ranged from paper and glued labels (best) down to flow wrap and translucent flexible film (worst). None of that shows up when you scan a proof with your phone at your desk.

So whichever carrier you choose, phone-scannability is not your acceptance test. ISO-graded verification is — details in [packaging and print guidelines](/gs1-digital-link/packaging-print-guidelines-qr).

## Head to head

| Dimension | QR code + Digital Link URI | GS1 DataMatrix |
|---|---|---|
| Printed footprint | Larger for the same data | Smaller — wins on tiny packs |
| Native phone camera | Opens a web experience directly | No consumer action by default |
| POS support (Sunrise 2027) | Approved carrier | Approved carrier |
| Consumer engagement | Yes — content, loyalty, transparency | Effectively none |
| Heritage | Consumer marketing, general retail | Healthcare, regulated supply chains |
| Payload | Web URI containing GS1 identifiers | GS1 element strings only |
| Web destination changeable after print | Yes, via resolver | No web destination to change |
| Typical fit | Food, beverage, beauty, household CPG | Pharma, medical, very small packs |

## The pack real-estate problem is real either way

Neither carrier replaces your linear barcode on day one. Until 2D scanning is universal at the checkouts you sell through, GS1 recommends dual-marking: UPC/EAN and the 2D code, side by side on the same pack. That means two symbols competing with your branding, mandatory labeling, and every claim your design team fought for. From inside the Tesco pilots, where milk lines run at 200 units a minute and suppliers were told line speed was untouchable, the space cost was a named pain point — QR codes are:

> "currently taking up quite a lot of important real estate on pack"
>
> — Sophie Christie, Supplier Enablement Lead, Tesco Quality Team, via [GS1 UK](https://www.gs1uk.org/insights/news/what-two-years-of-QR-code-pilots-taught-Tesco-and-GS1-UK)

This cuts both ways in the carrier decision. DataMatrix's smaller footprint eases the squeeze — but if you're paying the dual-marking real-estate tax anyway, a code that only checkout hardware can read earns nothing back from the shopper who's holding your pack. The pilots did end in production: Tesco converted its entire own-label core sausage range to GS1-powered QR codes in 2026, the first UK supermarket range to make the switch. The space problem is manageable; it just has to be designed for, not discovered at artwork stage.

## How to choose, by category

The decision logic is shorter than the debate usually is:

1. **General-retail CPG — food, beverage, household, beauty:** QR + Digital Link. Your pack is a media channel; shoppers scan codes to check ingredients, join loyalty programs, and verify claims. Choosing a carrier consumers can't use forfeits that entire surface, and packs in these categories have room for a QR.
2. **Healthcare, pharma, and anything under medicines regulation:** GS1 DataMatrix. It's the established carrier in those compliance regimes, your trading partners' infrastructure expects it, and consumer web engagement is usually restricted anyway.
3. **Very small packs — miniatures, vials, single-serves:** footprint may decide for you. If a print-quality-compliant QR physically doesn't fit alongside mandatory labeling, DataMatrix's density is the pragmatic answer.
4. **Split portfolios:** choose per line, not per company. A brand can run QR + Digital Link on retail packs and DataMatrix on clinical lines. The GS1 identifiers underneath are identical, so your master data doesn't fork.

If consumer engagement is anywhere in the business case, the tiebreaker always lands the same way: only one carrier turns a scan into a relationship.

## Bottom line

For checkout, the carriers are interchangeable — both are Sunrise 2027-approved and both deliver the GTIN to POS. Everywhere else they diverge: QR + Digital Link is phone-scannable into a web experience you can update after printing; GS1 DataMatrix is smaller, healthcare-proven, and consumer-silent. Most CPG brands selling through general retail should default to QR + Digital Link, reserve DataMatrix for regulated or space-starved lines, budget pack space for dual-marking through the transition — and verify at POS grade, because your phone's opinion of your barcode is not the one that counts.
