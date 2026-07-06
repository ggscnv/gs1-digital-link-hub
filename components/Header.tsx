import Link from "next/link";
import { CATEGORIES } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-baseline gap-2 shrink-0">
          <span className="text-lg font-bold tracking-tight text-foreground">
            Scanova
          </span>
          <span className="hidden text-sm font-medium text-muted sm:inline">
            / GS1 Digital Link Hub
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-muted lg:flex">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/topics/${c.slug}`}
              className="transition-colors hover:text-foreground"
            >
              {c.shortTitle}
            </Link>
          ))}
        </nav>
        <a
          href="https://scanova.io/"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-dark shrink-0"
        >
          Create a GS1 QR Code
        </a>
      </div>
    </header>
  );
}
