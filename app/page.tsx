import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import { getAllArticles, getArticlesByCategory } from "@/lib/content";
import { abs, CATEGORIES, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export default function HomePage() {
  const all = getAllArticles();
  const startHere = all.filter((a) => a.category === "foundations").slice(0, 3);

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: abs(),
    description: SITE_TAGLINE,
    publisher: {
      "@type": "Organization",
      name: "Scanova",
      url: "https://scanova.io/",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            For CPG brand teams
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Everything your brand needs to know about{" "}
            <span className="text-primary">GS1 Digital Link</span> &amp; GS1 QR
            Codes
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            The barcode on your pack is about to become a web address. {all.length}{" "}
            in-depth guides — grounded in the GS1 standard, real practitioner
            experiences, and hard data — on understanding, implementing, and
            getting marketing value from the 2D barcode transition before
            Sunrise 2027.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/what-is-gs1-digital-link"
              className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Start with the basics
            </Link>
            <Link
              href="/topics/sunrise-2027"
              className="rounded-lg border border-border-strong bg-white px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-2"
            >
              What is Sunrise 2027?
            </Link>
          </div>
        </div>
      </section>

      {/* Start here */}
      {startHere.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-14">
          <h2 className="text-2xl font-bold tracking-tight">New here? Start with these</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {startHere.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* All categories */}
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-4">
        {CATEGORIES.map((category) => {
          const articles = getArticlesByCategory(category.slug);
          if (articles.length === 0) return null;
          return (
            <div key={category.slug} className="mb-14">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">
                    {category.title}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                    {category.description}
                  </p>
                </div>
                <Link
                  href={`/topics/${category.slug}`}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View all →
                </Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
