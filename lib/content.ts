import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import GithubSlugger from "github-slugger";

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface FaqItem {
  q: string;
  a: string;
}

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  category: string;
  order: number;
  updated: string; // ISO date
  readMinutes: number;
  takeaways: string[];
  faq: FaqItem[];
}

export interface TocItem {
  id: string;
  text: string;
}

export interface Article extends ArticleMeta {
  html: string;
  toc: TocItem[];
}

function articleFiles(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));
}

function parseMeta(slug: string, raw: string): { meta: ArticleMeta; body: string } {
  const { data, content } = matter(raw);
  const words = content.split(/\s+/).length;
  const meta: ArticleMeta = {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    category: data.category ?? "foundations",
    order: data.order ?? 99,
    updated: data.updated ?? "2026-07-06",
    readMinutes: Math.max(3, Math.round(words / 220)),
    takeaways: data.takeaways ?? [],
    faq: (data.faq ?? []) as FaqItem[],
  };
  return { meta, body: content };
}

export function getAllArticles(): ArticleMeta[] {
  return articleFiles()
    .map((f) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, f), "utf8");
      return parseMeta(f.replace(/\.md$/, ""), raw).meta;
    })
    .sort((a, b) => a.order - b.order);
}

export function getArticlesByCategory(category: string): ArticleMeta[] {
  return getAllArticles().filter((a) => a.category === category);
}

export async function getArticle(slug: string): Promise<Article | null> {
  const file = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { meta, body } = parseMeta(slug, raw);

  const html = String(
    await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeSlug)
      .use(rehypeStringify)
      .process(body)
  );

  // Build the in-page TOC from H2 headings. The slugger must see every
  // heading (all levels) in document order to stay in sync with rehype-slug's
  // duplicate counters.
  const slugger = new GithubSlugger();
  const toc: TocItem[] = [];
  for (const match of body.matchAll(/^(#{2,4})\s+(.+)$/gm)) {
    const text = match[2].replace(/[*_`]/g, "").trim();
    const id = slugger.slug(text);
    if (match[1] === "##") toc.push({ id, text });
  }

  return { ...meta, html, toc };
}
