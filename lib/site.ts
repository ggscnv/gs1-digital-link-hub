export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gs1-digital-link-fable.vercel.app";

export const BASE_PATH = "/gs1-digital-link";

// Absolute URL for a path inside the hub, e.g. abs("/what-is-gs1-digital-link")
export function abs(path: string = ""): string {
  return `${SITE_URL}${BASE_PATH}${path}`;
}

export const SITE_NAME = "GS1 Digital Link Hub";
export const SITE_TAGLINE =
  "The CPG brand's knowledge base for GS1 Digital Link & GS1 QR Codes";

export interface Category {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "foundations",
    title: "Foundations",
    shortTitle: "Foundations",
    description:
      "What GS1 Digital Link is, how a GS1 QR Code differs from an ordinary one, and why the 2D transition matters for CPG brands.",
  },
  {
    slug: "standard",
    title: "The Standard, Explained",
    shortTitle: "The Standard",
    description:
      "The URI syntax, Application Identifiers, resolvers, and data carriers — decoded for non-engineers who still need to get it right.",
  },
  {
    slug: "sunrise-2027",
    title: "Sunrise 2027 & Compliance",
    shortTitle: "Sunrise 2027",
    description:
      "The global 2D-at-point-of-sale transition, retailer readiness, and the regulations (EU DPP, FSMA 204) pushing QR onto your packs.",
  },
  {
    slug: "implementation",
    title: "Implementation Playbook",
    shortTitle: "Implementation",
    description:
      "Step-by-step: from GTIN audit to resolver choice to print specs to pre-press testing — everything before you commit to a print run.",
  },
  {
    slug: "use-cases",
    title: "Marketing & Use Cases",
    shortTitle: "Use Cases",
    description:
      "Connected packaging experiences that actually get scanned: loyalty, transparency, recalls, sustainability storytelling.",
  },
  {
    slug: "measurement",
    title: "Measurement & Optimization",
    shortTitle: "Measurement",
    description:
      "Scan analytics, the KPIs that matter, and how to iterate destinations after the pack is printed.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
