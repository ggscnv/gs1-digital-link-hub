import Link from "next/link";
import type { ArticleMeta } from "@/lib/content";
import { getCategory } from "@/lib/site";

export default function ArticleCard({ article }: { article: ArticleMeta }) {
  const category = getCategory(article.category);
  return (
    <Link
      href={`/${article.slug}`}
      className="group flex h-full flex-col rounded-xl border border-border bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-lg hover:shadow-black/5"
    >
      <div className="flex items-center gap-2 text-xs font-medium">
        <span className="rounded-full bg-primary-tint px-2.5 py-1 text-primary">
          {category?.shortTitle ?? article.category}
        </span>
        <span className="text-muted">{article.readMinutes} min read</span>
      </div>
      <h3 className="mt-3 text-[1.05rem] font-semibold leading-snug text-foreground group-hover:text-primary">
        {article.title}
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
        {article.description}
      </p>
      <span className="mt-auto pt-4 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
        Read guide →
      </span>
    </Link>
  );
}
