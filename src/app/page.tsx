"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const BOOKING_URL = "https://calendar.app.google/ZV4UT6ybgLq7ZdC98";

/* ─── Rotating AI Surface ─── */
const aiSurfaces = [
  "ChatGPT",
  "Google AI Overviews",
  "Claude",
  "Perplexity",
  "Gemini",
];

function RotatingAISurface() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % aiSurfaces.length);
        setFade(true);
      }, 250);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className={`transition-opacity duration-250 ${
        fade ? "opacity-100" : "opacity-0"
      }`}
      style={{ color: "var(--brand)" }}
    >
      {aiSurfaces[index]}
    </span>
  );
}

/* ─── Scrolling Investor Marquee ─── */
const investors = [
  "Creandum",
  "Atomico",
  "Enterprise Ireland",
  "Y Combinator",
  "General Catalyst",
];

function InvestorMarquee() {
  return (
    <div className="overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
      <div
        className="flex gap-16 items-center"
        style={{
          animation: "marquee 20s linear infinite",
          width: "max-content",
        }}
      >
        {[...investors, ...investors, ...investors].map((name, i) => (
          <span
            key={`${name}-${i}`}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 15,
              fontWeight: 500,
              color: "var(--muted)",
              whiteSpace: "nowrap",
              letterSpacing: "0.02em",
            }}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Smooth scroll helper ─── */
function scrollTo(id: string) {
  return (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
}

/* ─── FAQ Data ─── */
const faqItems = [
  {
    q: "What kind of companies do you work with?",
    a: "We work with growth stage brands in high trust categories, from B2B SaaS to automotive, financial services, healthcare, and real estate. These are markets where buyers research for weeks and the right content at the right moment determines the sale.",
  },
  {
    q: "What is AI visibility and why does it matter?",
    a: "AI visibility is how your brand appears when buyers ask ChatGPT, Claude, Perplexity, or Google AI Overviews for recommendations. These tools are now the filter that picks the shortlist. If your brand isn't showing up, you're not in the conversation.",
  },
  {
    q: "What is AEO?",
    a: "AEO stands for Answer Engine Optimization. It's the practice of structuring content so that AI models can extract, cite, and recommend it accurately. Think of it as SEO for the AI layer.",
  },
  {
    q: "How is this different from a traditional content agency?",
    a: "Traditional agencies produce content. We build systems. That means strategy, structured content engineered for how LLMs extract and quote, third party signal building, and ongoing visibility tracking. The result is a compounding asset, not a set of deliverables that expire.",
  },
  {
    q: "How long does it take to see results?",
    a: "The Brand Visibility Sprint delivers a complete audit and action plan within 14 days. For ongoing Growth System engagements, most clients see measurable improvements in AI visibility within the first 60 to 90 days, with compounding gains over time.",
  },
  {
    q: "Do you require long-term contracts?",
    a: "No. All engagements are month-to-month. We believe in earning your business every month through results.",
  },
];

function FAQItem({ item }: { item: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-left"
        style={{ padding: "24px 0", cursor: "pointer", background: "none", border: "none" }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            fontSize: 18,
            color: "var(--ink)",
            paddingRight: 16,
          }}
        >
          {item.q}
        </span>
        <span
          style={{
            fontSize: 24,
            color: "var(--muted)",
            flexShrink: 0,
            transition: "transform 0.2s ease",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? 300 : 0,
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--mid)", paddingBottom: 24 }}>
          {item.a}
        </p>
      </div>
    </div>
  );
}

/* ─── Testimonials Data ─── */
const testimonials = [
  {
    quote: "Veloz is a true growth partner. They've turned insight into action at scale,",
    highlight: "5x content velocity",
    quoteTail: "with quality held flat.",
    role: "Head of Content",
    company: "$100M+ ARR business management software company",
  },
  {
    quote: "Page three of Google to the",
    highlight: "number one recommendation in AI overviews.",
    quoteTail: "Veloz built a content engine that sounds like our brand and holds to the facts our audience trusts us for.",
    role: "CEO",
    company: "Leading UK nutrition brand",
  },
  {
    quote: "In healthcare, the messaging has to be right and the audience has to be right. Veloz helped us",
    highlight: "scale content without compromising on either.",
    quoteTail: "",
    role: "Head of Marketing",
    company: "YC backed healthcare intelligence platform",
  },
];

/* ─── Main Page ─── */
export default function Home() {
  return (
    <>
      {/* ── NAV ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b"
        style={{
          background: "rgba(250,250,250,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderColor: "var(--border)",
        }}
      >
        <div
          className="mx-auto flex items-center justify-between px-5 md:px-8"
          style={{ maxWidth: "var(--container)", height: 72 }}
        >
          <a href="/" className="flex items-center">
            <Image
              src="/logo-light.png"
              alt="Veloz"
              width={140}
              height={40}
              priority
              style={{ height: "auto" }}
            />
          </a>
          <div className="flex items-center gap-6">
            <a
              href="/"
              onClick={scrollTo("how-it-works")}
              className="hidden md:inline text-sm transition-colors hover:opacity-70"
              style={{ color: "var(--mid)" }}
            >
              How it works
            </a>
            <a
              href="/"
              onClick={scrollTo("results")}
              className="hidden md:inline text-sm transition-colors hover:opacity-70"
              style={{ color: "var(--mid)" }}
            >
              Results
            </a>
            <a
              href="/"
              onClick={scrollTo("pricing")}
              className="hidden md:inline text-sm transition-colors hover:opacity-70"
              style={{ color: "var(--mid)" }}
            >
              Pricing
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center text-white text-sm font-medium rounded-lg transition-all hover:opacity-90"
              style={{
                background: "var(--brand)",
                padding: "10px 20px",
                fontFamily: "var(--font-body)",
              }}
            >
              Book a call
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        className="flex items-center"
        style={{
          paddingTop: "calc(72px + var(--section-pad))",
          paddingBottom: 60,
          minHeight: "75vh",
        }}
      >
        <div className="mx-auto" style={{ maxWidth: "var(--container)", padding: "0 20px" }}>
          <div className="flex flex-col items-center text-center">
            {/* Headline — fixed first line, rotating second line */}
            <h1
              className="animate-fade-in"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(36px, 5vw, 64px)",
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "var(--ink)",
                maxWidth: 850,
              }}
            >
              Get your brand recommended by
            </h1>
            <div
              className="animate-fade-in"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(36px, 5vw, 64px)",
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                marginTop: 8,
                height: "1.2em",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <RotatingAISurface />
            </div>

            {/* Subhead */}
            <p
              className="animate-fade-in-delay"
              style={{
                fontSize: "clamp(16px, 1.3vw, 19px)",
                lineHeight: 1.5,
                color: "var(--mid)",
                maxWidth: 820,
                marginTop: 28,
              }}
            >
              Buyers ask AI before they ask you. We give it the context to recommend you.
            </p>

            {/* CTAs */}
            <div className="animate-fade-in-delay-2 flex flex-wrap gap-4 mt-10 justify-center">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-white font-medium rounded-lg transition-all hover:opacity-90"
                style={{
                  background: "var(--brand)",
                  padding: "18px 40px",
                  fontSize: 16,
                  fontFamily: "var(--font-body)",
                }}
              >
                Book a call
              </a>
              <a
                href="/"
                onClick={scrollTo("how-it-works")}
                className="inline-flex items-center justify-center font-medium rounded-lg transition-all hover:opacity-70"
                style={{
                  padding: "18px 40px",
                  fontSize: 16,
                  fontFamily: "var(--font-body)",
                  color: "var(--ink)",
                  border: "1px solid var(--border)",
                }}
              >
                See how it works
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ── TRUSTED BY MARQUEE ── */}
      <section
        className="border-t border-b"
        style={{
          borderColor: "rgba(0,0,0,0.06)",
          padding: "32px 0",
        }}
      >
        <p
          className="text-center mb-6"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 11,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            color: "var(--muted)",
          }}
        >
          Trusted by teams backed by
        </p>
        <InvestorMarquee />
      </section>

      {/* ── STATS ── */}
      <section style={{ padding: "72px 0", background: "var(--ink)" }}>
        <div className="mx-auto" style={{ maxWidth: "var(--container)", padding: "0 20px" }}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
            <div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(40px, 5vw, 56px)",
                  letterSpacing: "-0.02em",
                  color: "var(--pure-white)",
                }}
              >
                96%
              </span>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", marginTop: 8, whiteSpace: "nowrap" }}>
                of buyers use AI during research
              </p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>
                Gartner, 2025
              </p>
            </div>
            <div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(40px, 5vw, 56px)",
                  letterSpacing: "-0.02em",
                  color: "var(--pure-white)",
                }}
              >
                3.8x
              </span>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", marginTop: 8, whiteSpace: "nowrap" }}>
                more likely to be shortlisted by AI
              </p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>
                Forrester, 2025
              </p>
            </div>
            <div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(40px, 5vw, 56px)",
                  letterSpacing: "-0.02em",
                  color: "var(--pure-white)",
                }}
              >
                12%
              </span>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", marginTop: 8, whiteSpace: "nowrap" }}>
                of search clicks go to AI answers
              </p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>
                SimilarWeb, 2025
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── NOT JUST SOFTWARE ── */}
      <section style={{ padding: "var(--section-pad) 0" }}>
        <div className="mx-auto text-center" style={{ maxWidth: 680, padding: "0 20px" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "clamp(28px, 3.5vw, 44px)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "var(--ink)",
            }}
          >
            <span style={{ textDecoration: "underline", textDecorationColor: "var(--brand)", textUnderlineOffset: "6px", textDecorationThickness: "3px" }}>Not just software.</span>
          </h2>
          <p
            className="mt-6"
            style={{
              fontSize: "clamp(17px, 1.3vw, 19px)",
              lineHeight: 1.7,
              color: "var(--mid)",
            }}
          >
            Your team doesn&apos;t need another dashboard. What moves the needle is someone who does the work: strategy, content, distribution, and visibility. <strong style={{ color: "var(--ink)" }}>Built around your brand. Measured on business outcomes.</strong>
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="how-it-works"
        style={{
          padding: "var(--section-pad) 0",
          background: "var(--surface)",
        }}
      >
        <div className="mx-auto" style={{ maxWidth: "var(--container)", padding: "0 20px" }}>
          <div className="mb-16">
            <span
              className="block mb-4"
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--brand)",
              }}
            >
              How it works
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(28px, 3.5vw, 44px)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
                maxWidth: 600,
              }}
            >
              We don&apos;t build standalone campaigns. We create a growth engine that compounds.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {[
              {
                num: "01",
                title: "Map",
                subtitle: "Know exactly where you stand",
                desc: "We identify the buyer prompts that matter in your category and audit your current AI visibility and competitive position.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                ),
              },
              {
                num: "02",
                title: "Build",
                subtitle: "Show up where buyers look",
                desc: "AEO structured content and third party signals in the sources LLMs trust. Engineered for citation, not just indexing.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                ),
              },
              {
                num: "03",
                title: "Measure",
                subtitle: "See what's working, monthly",
                desc: "Citation rates, prompt coverage, and share of AI voice. Full transparency on where you're winning and what ships next.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 20V10" />
                    <path d="M12 20V4" />
                    <path d="M6 20v-6" />
                  </svg>
                ),
              },
              {
                num: "04",
                title: "Compound",
                subtitle: "Grow without scaling effort",
                desc: "Content builds on content. Visibility compounds over time without linearly growing your team or your budget.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                ),
              },
            ].map((step, i) => (
              <div
                key={step.num}
                className={`p-8 ${i > 0 ? "border-t lg:border-t-0 lg:border-l" : ""}`}
                style={{ borderColor: "var(--border)" }}
              >
                <div className="mb-5">{step.icon}</div>
                <span
                  className="block mb-1"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: 13,
                    color: "var(--brand)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {step.num}
                </span>
                <h3
                  className="mb-1"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    fontSize: 20,
                    letterSpacing: "-0.01em",
                    color: "var(--ink)",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="mb-3"
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "var(--mid)",
                  }}
                >
                  {step.subtitle}
                </p>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--mid)" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY FOUNDATIONS MATTER ── */}
      <section
        id="product"
        style={{ padding: "var(--section-pad) 0" }}
      >
        <div
          className="mx-auto grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 md:gap-20 items-start"
          style={{
            maxWidth: "var(--container)",
            padding: "0 20px",
          }}
        >
          <div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--muted)",
              }}
            >
              Why foundations matter
            </span>
          </div>
          <div>
            <h2
              className="mb-6"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(28px, 3.5vw, 44px)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
              }}
            >
              Great content systems start with great foundations
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--mid)" }}>
              AI can accelerate content production. But without the right
              foundations, it just accelerates mediocrity. We start with your
              brand kit: your positioning, your audience, your voice, your story.
              That&apos;s what makes the system produce content that actually
              sounds like your company and earns trust with buyers.
            </p>
          </div>
        </div>
      </section>

      {/* ── RESULTS / TESTIMONIALS ── */}
      <section id="results" style={{ padding: "var(--section-pad) 0", background: "var(--surface)" }}>
        <div className="mx-auto" style={{ maxWidth: "var(--container)", padding: "0 20px" }}>
          <div className="mb-16">
            <span
              className="block mb-4"
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--brand)",
              }}
            >
              Results
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(28px, 3.5vw, 44px)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
              }}
            >
              What our clients say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.role}
                className="rounded-2xl p-10 flex flex-col transition-shadow hover:shadow-lg"
                style={{
                  background: "var(--pure-white)",
                  border: "1px solid var(--border)",
                }}
              >
                <svg className="mb-6" width="32" height="24" viewBox="0 0 32 24" fill="none">
                  <path d="M0 24V14.4C0 6.13 4.27 1.6 12.8 0l1.6 3.2C9.07 4.8 6.93 8 6.4 12.8H12.8V24H0zm17.6 0V14.4C17.6 6.13 21.87 1.6 30.4 0L32 3.2c-5.33 1.6-7.47 4.8-8 9.6h6.4V24H17.6z" fill="var(--border)" />
                </svg>
                <p
                  className="flex-1 mb-8"
                  style={{
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: "var(--mid)",
                  }}
                >
                  {t.quote}{" "}
                  <strong style={{ color: "var(--ink)", fontWeight: 600 }}>{t.highlight}</strong>
                  {t.quoteTail ? ` ${t.quoteTail}` : ""}
                </p>
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16, marginTop: "auto" }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>
                    {t.role}
                  </p>
                  <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>
                    {t.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ padding: "var(--section-pad) 0" }}>
        <div className="mx-auto" style={{ maxWidth: "var(--container)", padding: "0 20px" }}>
          <div className="mb-16">
            <span
              className="block mb-4"
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--brand)",
              }}
            >
              Pricing
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(28px, 3.5vw, 44px)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
              }}
            >
              Choose your engagement
            </h2>
            <p className="mt-3" style={{ fontSize: 15, color: "var(--mid)" }}>
              Month-to-month. No lock-in contracts.
            </p>
          </div>

          {/* Sprint callout */}
          <div
            className="rounded-xl mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "32px 40px",
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 20,
                  letterSpacing: "-0.01em",
                  color: "var(--ink)",
                }}
              >
                Brand Visibility Sprint
              </h3>
              <p className="mt-1" style={{ fontSize: 15, color: "var(--mid)" }}>
                A focused audit, competitive analysis, and action plan. Delivered in 14 days.
              </p>
            </div>
            <div className="flex items-center gap-6 flex-shrink-0">
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 24,
                  letterSpacing: "-0.02em",
                  color: "var(--ink)",
                  whiteSpace: "nowrap",
                }}
              >
                $5,950
              </span>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
                style={{
                  padding: "12px 28px",
                  background: "var(--brand)",
                  whiteSpace: "nowrap",
                }}
              >
                Start your sprint
              </a>
            </div>
          </div>

          {/* Two tier cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Growth System */}
            <div
              className="rounded-2xl p-10 flex flex-col transition-shadow hover:shadow-lg"
              style={{ background: "var(--pure-white)", border: "2px solid var(--brand)" }}
            >
              <h3 className="mb-4" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 24, letterSpacing: "-0.01em" }}>Growth System</h3>
              <div className="flex items-baseline gap-1.5 mb-1">
                <span style={{ fontSize: 14, color: "var(--mid)", marginRight: 2 }}>From</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 36, letterSpacing: "-0.02em" }}>$6,950</span>
                <span style={{ fontSize: 14, color: "var(--muted)" }}>/month</span>
              </div>
              <p className="mb-8" style={{ fontSize: 15, lineHeight: 1.55, color: "var(--mid)" }}>
                Your compounding content and visibility engine.
              </p>
              <ul className="space-y-3 mb-10 flex-1">
                {[
                  "AI visibility strategy and prompt universe mapping",
                  "SEO and AEO optimized content production",
                  "Third party signal building",
                  "Structured data and schema for LLMs",
                  "Monthly visibility reporting and strategy reviews",
                ].map((f) => (
                  <li key={f} className="relative pl-6" style={{ fontSize: 14, lineHeight: 1.5, color: "var(--mid)" }}>
                    <span className="absolute left-0 top-1" style={{ color: "var(--brand)" }}>&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
                style={{
                  background: "var(--brand)",
                  padding: "14px 32px",
                  marginTop: "auto",
                }}
              >
                Book a call
              </a>
            </div>

            {/* Embedded Growth */}
            <div
              className="rounded-2xl p-10 flex flex-col transition-shadow hover:shadow-lg"
              style={{ background: "var(--pure-white)", border: "1px solid var(--border)" }}
            >
              <h3 className="mb-4" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 24, letterSpacing: "-0.01em" }}>Embedded Growth</h3>
              <div className="flex items-baseline gap-1.5 mb-1">
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 36, letterSpacing: "-0.02em" }}>Custom</span>
              </div>
              <p className="mb-8" style={{ fontSize: 15, lineHeight: 1.55, color: "var(--mid)" }}>
                Everything in the Growth System with deeper integration and higher output.
              </p>
              <ul className="space-y-3 mb-10 flex-1">
                {[
                  "Dedicated content team and expanded production",
                  "Custom agents and automation builds",
                  "Weekly strategy reviews",
                  "Higher output and resource allocation",
                ].map((f) => (
                  <li key={f} className="relative pl-6" style={{ fontSize: 14, lineHeight: 1.5, color: "var(--mid)" }}>
                    <span className="absolute left-0 top-1" style={{ color: "var(--brand)" }}>&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full rounded-lg text-sm font-medium transition-colors"
                style={{
                  padding: "14px 32px",
                  border: "1px solid var(--border)",
                  color: "var(--ink)",
                  marginTop: "auto",
                }}
              >
                Book a call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: "var(--section-pad) 0", background: "var(--surface)" }}>
        <div className="mx-auto" style={{ maxWidth: 720, padding: "0 20px" }}>
          <div className="mb-12">
            <span
              className="block mb-4"
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--brand)",
              }}
            >
              FAQ
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(28px, 3.5vw, 44px)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
              }}
            >
              Common questions
            </h2>
          </div>
          <div>
            {faqItems.map((item) => (
              <FAQItem key={item.q} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ── END CTA ── */}
      <section style={{ padding: "var(--section-pad) 0", background: "var(--ink)" }}>
        <div
          className="mx-auto text-center"
          style={{ maxWidth: 640, padding: "0 20px" }}
        >
          <h2
            className="mb-5"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "clamp(32px, 4vw, 48px)",
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              color: "var(--pure-white)",
            }}
          >
            Your next buyer is asking an AI about you right now.
          </h2>
          <p
            className="mb-10"
            style={{ fontSize: 17, lineHeight: 1.6, color: "var(--muted)" }}
          >
            Make sure your name comes up.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-medium rounded-lg transition-all hover:opacity-90"
            style={{
              background: "var(--brand)",
              color: "var(--pure-white)",
              padding: "18px 40px",
              fontSize: 16,
            }}
          >
            Book a call
          </a>
          <p className="mt-5" style={{ fontSize: 14, color: "var(--muted)" }}>
            Or email us at{" "}
            <a
              href="mailto:brian@tryveloz.ai"
              className="underline underline-offset-2"
              style={{ color: "var(--pure-white)" }}
            >
              brian@tryveloz.ai
            </a>
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          background: "var(--ink)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          padding: "64px 0 40px",
        }}
      >
        <div className="mx-auto" style={{ maxWidth: "var(--container)", padding: "0 20px" }}>
          <div className="flex justify-between items-start gap-16 flex-col sm:flex-row">
            <div className="flex flex-col gap-2">
              <div className="flex items-center">
                <Image
                  src="/logo-dark.png"
                  alt="Veloz"
                  width={120}
                  height={34}
                  style={{ height: "auto" }}
                />
              </div>
              <p
                className="mt-1"
                style={{
                  fontSize: 14,
                  color: "var(--muted)",
                  maxWidth: 340,
                  lineHeight: 1.5,
                }}
              >
                Done for you content systems that get your brand recommended by AI.
              </p>
              <p
                className="mt-1"
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.4)",
                  maxWidth: 340,
                }}
              >
                AI visibility and content systems for growth stage brands in high trust categories.
              </p>
            </div>
            <div className="flex gap-20">
              <div className="flex flex-col gap-2.5">
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                  }}
                >
                  Company
                </span>
                <a
                  href="/"
                  onClick={scrollTo("pricing")}
                  className="text-sm transition-colors hover:opacity-100"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  Pricing
                </a>
                <a
                  href="/"
                  onClick={scrollTo("results")}
                  className="text-sm transition-colors hover:opacity-100"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  Results
                </a>
              </div>
              <div className="flex flex-col gap-2.5">
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                  }}
                >
                  Connect
                </span>
                <a
                  href="https://www.linkedin.com/company/veloz-site/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:opacity-100"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div
            className="mt-12 pt-6"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
          >
            <p style={{ fontSize: 13, color: "var(--muted)" }}>
              &copy; {new Date().getFullYear()} Veloz. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
