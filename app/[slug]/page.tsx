import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllArticles, getArticle, getArticlesByCategory } from "@/lib/content";
import { abs, CATEGORIES, getCategory, SITE_NAME } from "@/lib/site";
import ArticleCard from "@/components/ArticleCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: abs(`/${article.slug}`) },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      modifiedTime: article.updated,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const category = getCategory(article.category);
  const siblings = getArticlesByCategory(article.category);
  const related = siblings.filter((a) => a.slug !== article.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    dateModified: article.updated,
    url: abs(`/${article.slug}`),
    author: {
      "@type": "Organization",
      name: "Scanova",
      url: "https://scanova.io/",
    },
    publisher: {
      "@type": "Organization",
      name: "Scanova",
      url: "https://scanova.io/",
    },
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: abs() },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: abs() },
      {
        "@type": "ListItem",
        position: 2,
        name: category?.title ?? article.category,
        item: abs(`/topics/${article.category}`),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: abs(`/${article.slug}`),
      },
    ],
  };

  const faqJsonLd =
    article.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <div className="mx-auto max-w-6xl px-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="flex gap-12 pt-8">
        {/* Sidebar nav */}
        <aside className="hidden w-60 shrink-0 lg:block">
          <nav className="sticky top-24 max-h-[calc(100vh-8rem)] space-y-6 overflow-y-auto pb-8 pr-2 text-sm">
            {CATEGORIES.map((c) => {
              const items = getArticlesByCategory(c.slug);
              if (items.length === 0) return null;
              return (
                <div key={c.slug}>
                  <Link
                    href={`/topics/${c.slug}`}
                    className="font-semibold text-foreground hover:text-primary"
                  >
                    {c.title}
                  </Link>
                  <ul className="mt-2 space-y-1.5 border-l border-border">
                    {items.map((a) => (
                      <li key={a.slug}>
                        <Link
                          href={`/${a.slug}`}
                          className={`block border-l-2 py-0.5 pl-3 leading-snug transition-colors ${
                            a.slug === article.slug
                              ? "-ml-px border-primary font-medium text-primary"
                              : "-ml-px border-transparent text-muted hover:border-border-strong hover:text-foreground"
                          }`}
                        >
                          {a.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Article */}
        <article className="min-w-0 max-w-3xl flex-1 pb-8">
          <nav className="text-sm text-muted">
            <Link href="/" className="hover:text-foreground">
              Hub
            </Link>{" "}
            /{" "}
            <Link
              href={`/topics/${article.category}`}
              className="hover:text-foreground"
            >
              {category?.shortTitle}
            </Link>
          </nav>

          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-[2.5rem] sm:leading-[1.15]">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {article.description}
          </p>
          <p className="mt-4 text-sm text-muted">
            {article.readMinutes} min read · Updated{" "}
            {new Date(article.updated).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          {/* Key takeaways — answer-engine friendly summary */}
          {article.takeaways.length > 0 && (
            <section className="mt-8 rounded-xl border border-border bg-surface p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-primary">
                Key takeaways
              </h2>
              <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed">
                {article.takeaways.map((t, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* TOC */}
          {article.toc.length > 2 && (
            <nav className="mt-8 rounded-xl border border-border p-6">
              <p className="text-sm font-bold uppercase tracking-wider text-muted">
                In this guide
              </p>
              <ol className="mt-3 grid gap-1.5 text-[0.95rem] sm:grid-cols-2">
                {article.toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-muted transition-colors hover:text-primary"
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div
            className="prose-article mt-10"
            dangerouslySetInnerHTML={{ __html: article.html }}
          />

          {/* FAQ */}
          {article.faq.length > 0 && (
            <section className="mt-14 border-t border-border pt-10">
              <h2 className="text-2xl font-bold tracking-tight">
                Frequently asked questions
              </h2>
              <div className="mt-6 space-y-3">
                {article.faq.map((f, i) => (
                  <details
                    key={i}
                    className="group rounded-xl border border-border bg-white p-5 open:bg-surface"
                  >
                    <summary className="cursor-pointer list-none text-[1.02rem] font-semibold marker:hidden">
                      {f.q}
                    </summary>
                    <p className="mt-3 leading-relaxed text-[0.97rem] text-[#3d3d3d]">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="mt-14 rounded-xl bg-primary-tint p-7">
            <h2 className="text-xl font-bold tracking-tight">
              Ready to put a GS1 QR Code on your pack?
            </h2>
            <p className="mt-2 max-w-xl text-[0.97rem] leading-relaxed text-[#3d3d3d]">
              Scanova helps CPG brands generate GS1 Digital Link QR Codes,
              manage destinations after printing, and track scan analytics —
              without writing code.
            </p>
            <a
              href="https://scanova.io/"
              className="mt-5 inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Try Scanova free
            </a>
          </section>

          {/* Related */}
          {related.length > 0 && (
            <section className="mt-14">
              <h2 className="text-xl font-bold tracking-tight">
                Keep reading in {category?.title}
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </div>
  );
}
