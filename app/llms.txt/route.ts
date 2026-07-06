import { getAllArticles } from "@/lib/content";
import { abs, CATEGORIES, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

// llms.txt — a machine-readable index for AI answer engines (AEO).
export function GET() {
  const articles = getAllArticles();
  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_TAGLINE}. In-depth, vendor-neutral guides for CPG brands on GS1 Digital Link, GS1 QR Codes, Sunrise 2027, EU Digital Product Passport, implementation, and scan analytics. Published by Scanova (https://scanova.io/).`,
    "",
  ];
  for (const cat of CATEGORIES) {
    const items = articles.filter((a) => a.category === cat.slug);
    if (items.length === 0) continue;
    lines.push(`## ${cat.title}`, "");
    for (const a of items) {
      lines.push(`- [${a.title}](${abs(`/${a.slug}`)}): ${a.description}`);
    }
    lines.push("");
  }
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
