import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { getArticlesByCategory } from "@/lib/content";
import { abs, CATEGORIES, getCategory } from "@/lib/site";

interface Props {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  return {
    title: `${cat.title} — GS1 Digital Link Guides`,
    description: cat.description,
    alternates: { canonical: abs(`/topics/${cat.slug}`) },
    openGraph: { title: cat.title, description: cat.description },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const articles = getArticlesByCategory(cat.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: cat.title,
    description: cat.description,
    url: abs(`/topics/${cat.slug}`),
    hasPart: articles.map((a) => ({
      "@type": "Article",
      headline: a.title,
      url: abs(`/${a.slug}`),
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="pt-8 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">
          GS1 Digital Link Hub
        </Link>{" "}
        / <span className="text-foreground">{cat.title}</span>
      </nav>
      <header className="mt-6 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {cat.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {cat.description}
        </p>
      </header>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </div>

      <div className="mt-16 border-t border-border pt-8">
        <p className="text-sm font-semibold text-foreground">Other topics</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.filter((c) => c.slug !== cat.slug).map((c) => (
            <Link
              key={c.slug}
              href={`/topics/${c.slug}`}
              className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              {c.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
