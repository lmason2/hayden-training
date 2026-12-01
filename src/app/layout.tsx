import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";

/* ─── Fonts ──────────────────────────────────────────────────────────────── */

// Self-hosted so builds don't need to reach Google Fonts.
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-wght-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

/* ─── Metadata ───────────────────────────────────────────────────────────── */

const SITE_TITLE = "Hayden Mason Fitness | Personal Training in Arcadia & Scottsdale";
const SITE_DESCRIPTION =
  "Functional strength coaching with NASM-certified trainer Hayden Mason. Private training, small group classes, and online programs in Arcadia, Scottsdale, and nationwide.";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  // Used for link previews in texts and social apps
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Hayden Mason Fitness",
    type: "website",
  },
};

/* ─── Root Layout ────────────────────────────────────────────────────────── */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

/* ─── Navigation ─────────────────────────────────────────────────────────── */

const NAV_LINKS = [
  { href: "/#services",   label: "Services"  },
  { href: "/#about",      label: "About"     },
  { href: "/#philosophy", label: "Philosophy" },
  { href: "/contact",     label: "Contact"   },
];

function Nav() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        borderBottom: "1px solid var(--color-border)",
        backgroundColor: "color-mix(in srgb, var(--hm-ivory) 94%, transparent)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div className="mx-auto max-w-6xl flex items-center justify-between px-8 py-5">

        {/* Wordmark */}
        <Link href="/" className="flex flex-col items-center" style={{ opacity: 1 }}>
          <span
            className="tracking-[0.22em] uppercase transition-opacity duration-300 hover:opacity-60"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontWeight: 400,
              fontSize: "1.1rem",
              color: "var(--color-primary)",
            }}
          >
            Hayden Mason
          </span>
          <span className="label-caps mt-0.5" style={{ fontSize: "0.58rem" }}>
            Fitness
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="label-caps transition-opacity duration-300 hover:opacity-100"
              style={{ opacity: 0.55 }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile contact link */}
        <Link
          href="/contact"
          className="md:hidden label-caps transition-opacity duration-300 hover:opacity-100"
          style={{ opacity: 0.55 }}
        >
          Contact
        </Link>
      </div>
    </header>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--color-border)",
        backgroundColor: "var(--color-bg-muted)",
      }}
    >
      <div className="mx-auto max-w-6xl px-8 py-16">

        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10">

          {/* Brand */}
          <div className="flex flex-col items-center">
            <p
              className="tracking-[0.22em] uppercase"
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontWeight: 400,
                fontSize: "1.1rem",
                color: "var(--color-primary)",
              }}
            >
              Hayden Mason
            </p>
            <p className="label-caps mt-1" style={{ fontSize: "0.58rem" }}>
              Fitness
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="label-caps transition-opacity duration-300 hover:opacity-100"
                  style={{ opacity: 0.45 }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex gap-6">
              <a
                href="https://www.instagram.com/haydensparks/"
                target="_blank"
                rel="noopener noreferrer"
                className="label-caps transition-opacity duration-300 hover:opacity-100"
                style={{ opacity: 0.45 }}
              >
                Instagram
              </a>
              <a
                href="mailto:hayden@masonendurance.com"
                className="label-caps transition-opacity duration-300 hover:opacity-100"
                style={{ opacity: 0.45 }}
              >
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="thin-line my-8" />

        {/* Bottom row */}
        <p className="label-caps" style={{ opacity: 0.38, fontSize: "0.6rem" }}>
          © {new Date().getFullYear()} Hayden Mason
        </p>
      </div>
    </footer>
  );
}
