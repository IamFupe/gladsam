"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "Gladsam didn't just handle our audit — they transformed how we think about financial governance. Their insights have saved us millions in tax exposure alone.",
    name: "James Odhiambo",
    role: "CEO, Fahari Technologies",
    initials: "JO",
    color: "#3385ff",
    stars: 5,
  },
  {
    quote:
      "As a fast-growing startup, we needed a firm that could scale with us and think strategically. Gladsam is that firm. Exceptional service, always proactive.",
    name: "Wanjiru Kamau",
    role: "Co-founder, BuniHub",
    initials: "WK",
    color: "#d4a017",
    stars: 5,
  },
  {
    quote:
      "Our payroll used to be a monthly nightmare. Since Gladsam took over 3 years ago, there has not been a single error or compliance issue. Zero. They are that good.",
    name: "Michael Otieno",
    role: "CFO, Serengeti Logistics",
    initials: "MO",
    color: "#66a3ff",
    stars: 5,
  },
  {
    quote:
      "The tax advisory team at Gladsam helped us restructure our holding company setup and the savings were remarkable. Genuinely world-class expertise.",
    name: "Fatuma Hassan",
    role: "Director, HorizonProp Group",
    initials: "FH",
    color: "#e6b830",
    stars: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Auto-rotate
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32"
      style={{ zIndex: 2 }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(0, 102, 255, 0.04) 0%, transparent 60%)",
          zIndex: 0,
        }}
      />

      <div
        className="max-w-7xl mx-auto px-6 lg:px-8"
        style={{ position: "relative", zIndex: 1 }}
      >
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
            style={{
              background: "rgba(0, 102, 255, 0.08)",
              border: "1px solid rgba(0, 102, 255, 0.2)",
              color: "#3385ff",
              fontFamily: "var(--font-space-grotesk)",
            }}
          >
            Client Stories
          </div>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              letterSpacing: "-0.02em",
              color: "#f0f4ff",
            }}
          >
            What Our Clients{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #3385ff, #d4a017)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Actually Say
            </span>
          </h2>
        </div>

        {/* Featured Testimonial */}
        <div className="reveal">
          <div
            className="glass-card p-8 md:p-12 text-center max-w-4xl mx-auto mb-12"
            style={{
              border: `1px solid ${testimonials[activeIndex].color}25`,
              boxShadow: `0 0 60px ${testimonials[activeIndex].color}10`,
              transition: "all 0.5s ease",
            }}
          >
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-8">
              {Array.from({ length: testimonials[activeIndex].stars }).map((_, i) => (
                <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#d4a017">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <blockquote
              className="text-xl md:text-2xl font-semibold leading-relaxed mb-8"
              style={{ color: "#f0f4ff", fontFamily: "var(--font-space-grotesk)" }}
            >
              &ldquo;{testimonials[activeIndex].quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm"
                style={{
                  background: `linear-gradient(135deg, ${testimonials[activeIndex].color}40, ${testimonials[activeIndex].color}20)`,
                  border: `1px solid ${testimonials[activeIndex].color}50`,
                  color: testimonials[activeIndex].color,
                  fontFamily: "var(--font-space-grotesk)",
                }}
              >
                {testimonials[activeIndex].initials}
              </div>
              <div className="text-left">
                <div className="font-semibold" style={{ color: "#f0f4ff" }}>
                  {testimonials[activeIndex].name}
                </div>
                <div className="text-sm" style={{ color: "#8899bb" }}>
                  {testimonials[activeIndex].role}
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === activeIndex ? "24px" : "8px",
                  height: "8px",
                  background:
                    i === activeIndex
                      ? "linear-gradient(90deg, #3385ff, #d4a017)"
                      : "rgba(255,255,255,0.15)",
                }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Mini cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActiveIndex(i)}
              className="testimonial-card glass-card p-5 text-left"
              style={{
                border: `1px solid ${i === activeIndex ? t.color + "40" : "rgba(255,255,255,0.05)"}`,
                boxShadow: i === activeIndex ? `0 0 20px ${t.color}15` : "none",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0"
                  style={{
                    background: `${t.color}20`,
                    border: `1px solid ${t.color}40`,
                    color: t.color,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-xs font-semibold" style={{ color: "#f0f4ff" }}>
                    {t.name}
                  </div>
                  <div className="text-xs" style={{ color: "#8899bb" }}>
                    {t.role}
                  </div>
                </div>
              </div>
              <p
                className="text-xs leading-relaxed line-clamp-2"
                style={{ color: "#8899bb" }}
              >
                {t.quote}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
