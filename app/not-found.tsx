import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start px-5 py-24">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">
        404
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        This page doesn&apos;t resolve
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Like a QR code pointing at a dead URL, this link goes nowhere. The
        guide may have moved — the hub index has everything.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
      >
        Back to the hub
      </Link>
    </div>
  );
}
