import Link from "next/link";
import { CATEGORIES } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <p className="text-base font-bold text-foreground">
            Scanova <span className="font-medium text-muted">/ GS1 Digital Link Hub</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            An open knowledge base for CPG brands preparing for GS1 Digital
            Link, GS1 QR Codes, and the Sunrise 2027 transition. Built by the
            team at{" "}
            <a href="https://scanova.io/" className="text-link hover:underline">
              Scanova
            </a>
            .
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Learn</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {CATEGORIES.slice(0, 3).map((c) => (
              <li key={c.slug}>
                <Link href={`/topics/${c.slug}`} className="hover:text-foreground">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Do</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {CATEGORIES.slice(3).map((c) => (
              <li key={c.slug}>
                <Link href={`/topics/${c.slug}`} className="hover:text-foreground">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} Scanova. GS1® and GS1 Digital Link® are
        registered trademarks of GS1 AISBL. This site is an independent
        educational resource.
      </div>
    </footer>
  );
}
