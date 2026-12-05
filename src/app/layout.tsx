import type { Metadata } from "next";
import { NewsletterSignup } from "@/components/newsletter-signup";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { personJsonLd, PROPERTIES, SITE_URL, SOCIAL, websiteJsonLd } from "@/lib/site";

const COPYRIGHT_YEAR = 2026;

export const metadata: Metadata = {
  title: {
    default: "Sean C. Orr, M.D. — Neurologist & Physician Entrepreneur",
    template: "%s | Sean C. Orr, M.D.",
  },
  description:
    "Fellowship-trained neurologist, physician entrepreneur, and media operator building the infrastructure for physician-led brain health innovation.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Sean C. Orr, M.D.",
    title: "Sean C. Orr, M.D. — Neurologist & Physician Entrepreneur",
    description:
      "Fellowship-trained neurologist, physician entrepreneur, and media operator building the infrastructure for physician-led brain health innovation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sean C. Orr, M.D.",
    description:
      "Fellowship-trained neurologist, physician entrepreneur, and media operator.",
  },
  robots: {
    index: true,
    follow: true,
  },
  // Each page sets its own canonical URL. A canonical here would be inherited
  // by every page and tell search engines that all pages are the home page.
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/ventures", label: "Ventures" },
  { href: "/media", label: "Media" },
  { href: "/speaking", label: "Speaking" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-cream/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
        <Link
          href="/"
          className="font-serif text-lg font-medium tracking-tight sm:text-xl text-navy transition-colors hover:text-gold-deep"
        >
          Sean C. Orr, M.D.
        </Link>
        <ul className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-xs font-semibold uppercase tracking-[0.15em] text-navy/70 transition-colors hover:text-gold-deep"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="flex gap-3 sm:gap-4 md:hidden">
          {navLinks.slice(1).map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-xs font-medium text-navy/75 transition-colors hover:text-gold-deep"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

const footerLink = "text-sm text-cream/70 transition-colors hover:text-gold";
const footerHeading = "text-xs font-semibold uppercase tracking-[0.2em] text-gold/80";

function Footer() {
  return (
    <footer className="border-t-2 border-gold/60 bg-navy text-cream/70">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-10 text-center sm:grid-cols-2 sm:text-left md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="sm:col-span-2 md:col-span-1">
            <p className="font-serif text-2xl text-cream">Sean C. Orr, M.D.</p>
            <p className="mt-1 text-xs uppercase tracking-[0.15em] text-gold/80">
              Neurologist &middot; Physician Entrepreneur &middot; Media Operator
            </p>
            <div className="mt-6 flex justify-center sm:justify-start">
              <NewsletterSignup tone="dark" />
            </div>
          </div>
          <nav aria-label="Ventures">
            <h2 className={footerHeading}>Ventures</h2>
            <ul className="mt-4 space-y-2">
              {PROPERTIES.map((p) => (
                <li key={p.url}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className={footerLink}>
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Social media">
            <h2 className={footerHeading}>Follow</h2>
            <ul className="mt-4 space-y-2">
              {SOCIAL.map((p) => (
                <li key={p.url}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer me" className={footerLink}>
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col items-center gap-3 border-t border-cream/10 pt-6 text-xs text-cream/55 md:flex-row md:justify-between">
          <p className="text-center md:text-left">
            &copy; {COPYRIGHT_YEAR} Sean C. Orr, M.D. Professional information only, not medical advice.
          </p>
          <ul className="flex gap-5">
            <li>
              <Link href="/faq" className="transition-colors hover:text-gold">FAQ</Link>
            </li>
            <li>
              <Link href="/privacy" className="transition-colors hover:text-gold">Privacy Notice</Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-gold">Terms of Service</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-cream text-navy">
        <a
          href="#main"
          className="sr-only rounded-md bg-navy px-4 py-2 text-sm font-semibold text-cream focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
