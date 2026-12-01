import Link from "next/link";
import Image from "next/image";

/* ─── Content ────────────────────────────────────────────────────────────────
   Swap copy and assets here when ready.
──────────────────────────────────────────────────────────────────────────── */

const HERO = {
  eyebrow: "", // was "Strength Training for Women"
  // Each pair is two lines: plain text, then the italic accent line
  headingLines: [
    { plain: "Built for how", italic: "you move." },
    { plain: "Designed for how", italic: "you live." },
  ],
  // Color of the italic lines: "var(--hm-terracotta)" or "var(--color-primary)" (black)
  italicColor: "var(--hm-terracotta)",
  body: "Coaching built on functional strength and intentional movement, so you feel capable in every season of life: on the field, in the gym, and for decades to come.",
  ctaPrimary: "Start Training",
  ctaSecondary: "How I Coach",
};

const SERVICES = [
  {
    id: "personal-training",
    number: "01",
    title: "Private Training",
    subtitle: "One-on-One",
    description:
      "60-minute sessions built for your physiology, lifestyle, and long-term goals. Private training is hands-on and technique-focused, with results that last.",
  },
  {
    id: "small-group",
    number: "02",
    title: "Small Group Classes",
    subtitle: "Community",
    description:
      "Strength training in a group of 3–4 people. Personal attention to form, with the energy and accountability of training together.",
  },
  {
    id: "online-programs",
    number: "03",
    title: "Online Programs",
    subtitle: "Self-Paced",
    description:
      "Fully customized training plans you can follow from anywhere. Train on your terms, with expert guidance every step of the way.",
  },
];

const ABOUT = {
  eyebrow: "About Me",
  heading: "Hi, I’m Hayden",
  body: [
    "I'm a NASM-certified personal trainer and private running coach. As a former collegiate distance runner at Arizona State University, I've built my life around movement, and now I help others do the same. I work with clients in person across Arcadia and Scottsdale, and virtually nationwide.",
    "My path with fitness hasn't always been smooth. For years, I battled injuries and setbacks. That season taught me patience and perseverance, but above all, it taught me that every body is different. Training should be thoughtfully tailored to address your weaknesses and keep you strong for the long run.",
    "That belief is the foundation of my philosophy. I take a holistic approach, starting with how your body is uniquely designed to move, then exploring where we can refine. I want every woman I work with to trust her body, understand its strengths, and carry that confidence into every part of her life.",
  ],
};

const PHILOSOPHY = {
  eyebrow: "My Philosophy",
  statement:
    "Movement is the foundation of a healthy mind and body. It heals, it restores, and it gives you the strength to enjoy life to the fullest.",
  pillars: [
    { title: "Functional Strength", belief: "The real benefits of training happen outside the gym. I focus on movements that carry over into your everyday life, so you feel strong in everything you do." },
    { title: "Intentional Movement", belief: "How you move matters more than how much you move. Bringing purpose to every rep keeps your body healthy, sharpens your mind, and builds results that last." },
    { title: "Longevity", belief: "Fitness isn't a season, it's a lifestyle. The strength you build today creates vitality for years to come, giving you more energy and more time with the people you love." },
  ],
};

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "I love every opportunity I get to work with Hayden! Her workouts are challenging but they are so rewarding, both mentally and physically.",
    name: "Rachel B.",
    role: "Client since August",
  },
  {
    id: 2,
    quote:
      "Working with Hayden as my personal trainer has been a joy during my pregnancy! She prioritized my needs and goals and developed the perfect training program for me in this season.",
    name: "Mekena M.",
    role: "Client since November",
  },
];

/* ─── Page ────────────────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Services />
      <About />
      <Testimonials />
    </>
  );
}

/* ─── Hero ────────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--color-bg)", paddingTop: "5rem" }}
    >
      <div className="flex-1 flex items-center">
      <div className="mx-auto max-w-6xl w-full px-8 py-16 grid lg:grid-cols-2 gap-16 items-center">

        {/* Text */}
        <div className="flex flex-col gap-8 animate-fade-in-up">

          {/* Eyebrow — hidden for now; set HERO.eyebrow to a non-empty string to bring it back */}
          {HERO.eyebrow && (
            <div className="flex items-center gap-4">
              <div style={{ height: "2px", width: "20px", backgroundColor: "var(--hm-terracotta)" }} />
              <span className="label-caps">{HERO.eyebrow}</span>
            </div>
          )}

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontWeight: 300,
              letterSpacing: "-0.01em",
              lineHeight: 1.05,
              color: "var(--color-primary)",
            }}
          >
            {HERO.headingLines.map((pair) => (
              <span key={pair.plain} className="block">
                <span className="block">{pair.plain}</span>
                <em className="block" style={{ fontStyle: "italic", color: HERO.italicColor }}>
                  {pair.italic}
                </em>
              </span>
            ))}
          </h1>

          {/* Body */}
          <p
            className="text-sm leading-relaxed max-w-md animate-fade-in-up delay-1"
            style={{ color: "var(--color-muted)", letterSpacing: "0.025em" }}
          >
            {HERO.body}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-6 pt-2 animate-fade-in-up delay-2">
            <Link href="/contact" className="btn-primary">
              {HERO.ctaPrimary}
            </Link>
            <a
              href="#services"
              className="label-caps transition-opacity duration-300 hover:opacity-100"
              style={{
                color: "var(--color-muted)",
                borderBottom: "1px solid var(--color-border)",
                paddingBottom: "2px",
                opacity: 0.7,
              }}
            >
              {HERO.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative hidden lg:block animate-fade-in delay-3">
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "3 / 4",
              maxHeight: "600px",
              overflow: "hidden",
              border: "1px solid var(--color-border)",
              zIndex: 1,
            }}
          >
            <Image
              src="/hayden.JPG"
              alt="Hayden Mason"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              style={{ objectPosition: "center 35%" }}
              priority
            />
          </div>
          {/* Decorative offset frame */}
          <div
            className="absolute -bottom-4 -right-4 pointer-events-none"
            style={{
              width: "100%",
              maxHeight: "600px",
              height: "100%",
              border: "1.5px solid var(--hm-sage)",
              opacity: 0.55,
              zIndex: 0,
            }}
          />
        </div>
      </div>
      </div>

    </section>
  );
}

/* ─── Statement ───────────────────────────────────────────────────────────── */

function Statement() {
  return (
    <section
      id="philosophy"
      className="py-24 md:py-32"
      style={{ backgroundColor: "var(--hm-dust-blue)", scrollMarginTop: "5rem" }}
    >
      <div className="mx-auto max-w-6xl px-8">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="label-caps" style={{ color: "var(--hm-olive)" }}>
            {PHILOSOPHY.eyebrow}
          </span>
          <p
            className="mt-6 text-2xl sm:text-3xl md:text-4xl leading-relaxed"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontWeight: 300,
              color: "var(--hm-charcoal)",
            }}
          >
            {PHILOSOPHY.statement}
          </p>
        </div>

        {/* Divider */}
        <div className="h-px my-14 md:my-16" style={{ backgroundColor: "rgba(46,41,37,0.2)" }} />

        {/* Pillars */}
        <ul className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12">
          {PHILOSOPHY.pillars.map((pillar) => (
            <li key={pillar.title} className="flex flex-col items-center text-center gap-3">
              <div
                className="w-2 h-2 rotate-45 mb-2"
                style={{ backgroundColor: "var(--hm-terracotta)" }}
                aria-hidden="true"
              />
              <h3
                className="text-xl lg:text-2xl whitespace-nowrap"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontWeight: 400,
                  color: "var(--hm-charcoal)",
                }}
              >
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(46,41,37,0.72)" }}>
                {pillar.belief}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── Services ────────────────────────────────────────────────────────────── */

function Services() {
  return (
    <section
      id="services"
      className="py-24 md:py-36"
      style={{ backgroundColor: "var(--color-bg)", scrollMarginTop: "5rem" }}
    >
      <div className="mx-auto max-w-6xl px-8">

        {/* Section header */}
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-4 mb-6">
            <div style={{ height: "2px", width: "20px", backgroundColor: "var(--hm-sage)" }} />
            <span className="label-caps">Services</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontWeight: 300,
              letterSpacing: "-0.01em",
              lineHeight: 1.1,
              color: "var(--color-primary)",
            }}
          >
            A considered approach
            <br />
            <em style={{ fontStyle: "italic" }}>to every client.</em>
          </h2>
        </div>

        {/* Service cards */}
        <div
          className="grid md:grid-cols-3"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              hasDivider={index < SERVICES.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  hasDivider,
}: {
  service: (typeof SERVICES)[number];
  hasDivider: boolean;
}) {
  return (
    <div
      className="service-card flex flex-col gap-6 p-10 group"
      style={{
        borderBottom: "1px solid var(--color-border)",
        borderRight: hasDivider ? "1px solid var(--color-border)" : undefined,
      }}
    >
      {/* Number */}
      <span
        className="text-5xl select-none"
        style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontWeight: 300,
          color: "var(--hm-terracotta)",
          opacity: 0.55,
          lineHeight: 1,
        }}
      >
        {service.number}
      </span>

      {/* Title block */}
      <div>
        <h3
          className="text-2xl mb-1"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontWeight: 400,
            color: "var(--color-primary)",
          }}
        >
          {service.title}
        </h3>
        <p className="label-caps" style={{ fontSize: "0.6rem" }}>{service.subtitle}</p>
      </div>

      {/* Animated rule */}
      <div
        className="transition-all duration-500 group-hover:w-full"
        style={{ height: "2px", width: "2rem", backgroundColor: "var(--hm-sage)" }}
      />

      {/* Description */}
      <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
        {service.description}
      </p>

      {/* Inquire link */}
      <Link
        href="/contact"
        className="self-start label-caps mt-auto pb-0.5 transition-colors duration-300 hover:opacity-100"
        style={{
          borderBottom: "1px solid var(--color-border)",
          color: "var(--color-muted)",
          opacity: 0.7,
        }}
      >
        Inquire →
      </Link>
    </div>
  );
}

/* ─── About ───────────────────────────────────────────────────────────────── */

function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-36"
      style={{ backgroundColor: "var(--color-bg-muted)", scrollMarginTop: "5rem" }}
    >
      <div className="mx-auto max-w-6xl px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Hayden portrait */}
          <div className="relative">
            {/* Decorative offset frame — behind the image */}
            <div
              className="absolute -top-4 -left-4 w-full h-full pointer-events-none"
              style={{
                border: "1.5px solid var(--hm-sage)",
                opacity: 0.6,
                zIndex: 0,
              }}
            />
            {/* Image — in front of frame */}
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "4 / 5",
                overflow: "hidden",
                border: "1px solid var(--color-border)",
                zIndex: 1,
              }}
            >
              <Image
                src="/hayden-about.jpg"
                alt="Hayden Mason"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
                style={{ objectPosition: "center bottom" }}
              />
            </div>
          </div>

          {/* Text */}
          <div className="flex flex-col gap-8 lg:pt-10">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div style={{ height: "2px", width: "20px", backgroundColor: "var(--hm-terracotta)" }} />
                <span className="label-caps">{ABOUT.eyebrow}</span>
              </div>
              <h2
                className="text-4xl sm:text-5xl md:text-6xl"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontWeight: 300,
                  letterSpacing: "-0.01em",
                  lineHeight: 1.05,
                  color: "var(--color-primary)",
                }}
              >
                {ABOUT.heading}
              </h2>
            </div>

            <div className="flex flex-col gap-5">
              {ABOUT.body.map((para, i) => (
                <p
                  key={i}
                  className="text-sm leading-[1.9]"
                  style={{ color: "var(--color-muted)" }}
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="pt-2">
              <Link href="/contact" className="btn-outline">
                Work Together
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ────────────────────────────────────────────────────────── */

function Testimonials() {
  return (
    <section
      className="py-16 md:py-24"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      <div className="mx-auto max-w-6xl px-8">

        {/* Header */}
        <div className="mb-10">
          <h2
            className="text-4xl sm:text-5xl"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontWeight: 300,
              color: "var(--color-bg)",
            }}
          >
            What clients say.
          </h2>
        </div>

        {/* Quotes */}
        <div
          className="grid md:grid-cols-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          {TESTIMONIALS.map((t, index) => (
            <div
              key={t.id}
              className="p-8 md:p-10 flex flex-col justify-between gap-6"
              style={{
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                borderRight:
                  index < TESTIMONIALS.length - 1
                    ? "1px solid rgba(255,255,255,0.1)"
                    : undefined,
              }}
            >
              <blockquote
                className="text-xl sm:text-2xl leading-relaxed"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontWeight: 300,
                  fontStyle: "italic",
                  color: "var(--color-bg)",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="h-px w-8" style={{ backgroundColor: "var(--hm-sage)" }} />
                <div>
                  <p className="label-caps" style={{ color: "rgba(245,241,234,0.5)", fontSize: "0.6rem" }}>
                    {t.name}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(245,241,234,0.32)" }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link href="/contact" className="btn-outline-light">
            Start Your Journey
          </Link>
        </div>
      </div>
    </section>
  );
}
