import Link from "next/link";
import ContactForm from "./ContactForm";

/* ─── Content ────────────────────────────────────────────────────────────────
   TODO: Update email, Instagram handle, and booking link.
──────────────────────────────────────────────────────────────────────────── */

const CONTACT_INFO = {
  email:        "hayden@masonendurance.com",
  phone:        "602-500-6096",
  phoneHref:    "tel:+16025006096",
  instagram:    "@haydensparks",
  instagramUrl: "https://www.instagram.com/haydensparks/",
};

/* ─── Page ────────────────────────────────────────────────────────────────── */

export default function ContactPage() {
  return (
    <div style={{ backgroundColor: "var(--color-bg)", minHeight: "100vh" }}>

      {/* Page header */}
      <div
        className="pt-32 pb-20 md:pb-28"
        style={{
          backgroundColor: "var(--color-bg-muted)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="mx-auto max-w-6xl px-8">
          <div className="flex items-center gap-4 mb-6">
            <div style={{ height: "2px", width: "20px", backgroundColor: "var(--hm-terracotta)" }} />
            <span className="label-caps">Contact</span>
          </div>
          <h1
            className="text-5xl sm:text-6xl md:text-7xl max-w-2xl"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontWeight: 300,
              letterSpacing: "-0.01em",
              lineHeight: 1.05,
              color: "var(--color-primary)",
            }}
          >
            Begin your
            <br />
            <em style={{ fontStyle: "italic" }}>practice.</em>
          </h1>
          <p
            className="mt-6 text-sm leading-relaxed max-w-md"
            style={{ color: "var(--color-muted)", letterSpacing: "0.025em" }}
          >
            Ready to train together, or simply want to learn more? Reach out! I respond
            to all inquiries within 24 hours to schedule a free consultation.
          </p>
        </div>
      </div>

      {/* Content */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-8 grid lg:grid-cols-5 gap-16 items-start">

          {/* Left: contact info */}
          <div className="lg:col-span-2 flex flex-col gap-12">
            <div>
              <h2
                className="mb-6"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontWeight: 400,
                  fontSize: "1.3rem",
                  letterSpacing: "0.04em",
                  color: "var(--color-primary)",
                }}
              >
                Direct Contact
              </h2>

              <div className="flex flex-col">
                <div
                  className="py-4"
                  style={{ borderTop: "1px solid var(--color-border)" }}
                >
                  <p className="label-caps mb-1.5" style={{ fontSize: "0.6rem" }}>Email</p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="link-accent-hover text-sm"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <div
                  className="py-4"
                  style={{ borderTop: "1px solid var(--color-border)" }}
                >
                  <p className="label-caps mb-1.5" style={{ fontSize: "0.6rem" }}>Phone</p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="link-accent-hover text-sm"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
                <div
                  className="py-4"
                  style={{ borderTop: "1px solid var(--color-border)" }}
                >
                  <p className="label-caps mb-1.5" style={{ fontSize: "0.6rem" }}>Instagram</p>
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-accent-hover text-sm"
                  >
                    {CONTACT_INFO.instagram}
                  </a>
                </div>
              </div>
            </div>

            {/* Back link */}
            <Link
              href="/"
              className="label-caps self-start transition-opacity duration-300 hover:opacity-100"
              style={{ opacity: 0.42, fontSize: "0.6rem" }}
            >
              ← Back to home
            </Link>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
