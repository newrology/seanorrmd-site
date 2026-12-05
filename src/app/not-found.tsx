import Link from "next/link";

// Branded 404: shown for any address the site doesn't have.
export default function NotFound() {
  return (
    <section className="band-dark px-6 py-24 text-cream md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <span className="rule-gold mx-auto" aria-hidden="true" />
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Page not found</p>
        <h1 className="mt-5 font-serif text-4xl font-medium leading-tight tracking-tight md:text-6xl">
          That page isn&apos;t here.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/75 md:text-lg">
          The link may be old or mistyped. These are the places most visitors are looking for.
        </p>
        <nav aria-label="Popular pages" className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-navy transition-colors hover:bg-gold-light"
          >
            Home
          </Link>
          {[
            { href: "/about", label: "About Dr. Orr" },
            { href: "/speaking", label: "Speaking" },
            { href: "/media", label: "Media" },
            { href: "/contact", label: "Contact" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full border border-cream/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:border-gold hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
