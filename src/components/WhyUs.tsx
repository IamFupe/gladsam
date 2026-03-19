"use client";

import { useEffect, useRef } from "react";

const propositions = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="#3385ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Tech-Powered Precision",
    description:
      "We leverage cloud-based financial platforms and AI-assisted analysis tools to deliver insights that traditional firms simply cannot match. Real-time data, real-time decisions.",
    accent: "#3385ff",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#d4a017" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Regulatory Fortress",
    description:
      "Stay impervious to regulatory risk. Our deep expertise in KRA, Companies Act, and international compliance standards ensures you are always protected and ahead of changes.",
    accent: "#d4a017",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="3" stroke="#66a3ff" strokeWidth="1.5"/>
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" stroke="#66a3ff" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Elite Advisory Network",
    description:
      "Access to a curated network of legal counsel, investment bankers, and sector specialists. When your business needs cross-functional intelligence, we connect all the dots.",
    accent: "#66a3ff",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#e6b830" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="9" cy="7" r="4" stroke="#e6b830" strokeWidth="1.5"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#e6b830" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Dedicated Account Teams",
    description:
      "No call centers. No generic support. Each client receives a dedicated team that knows their business deeply — available, responsive, and proactively on your side.",
    accent: "#e6b830",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 3h18M3 9h18M3 15h11M3 21h7" stroke="#3385ff" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 16l5 5m0-5l-5 5" stroke="#d4a017" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="18.5" cy="18.5" r="3.5" stroke="#d4a017" strokeWidth="1.5"/>
      </svg>
    ),
    title: "Transparent Reporting",
    description:
      "Executive-grade dashboards and monthly intelligence reports that translate complex financial data into clear, actionable strategic insights for leadership teams.",
    accent: "#3385ff",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="#d4a017" strokeWidth="1.5"/>
        <path d="M12 22V12M12 12L3.27 7M12 12l8.73-5" stroke="#d4a017" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "East Africa Reach",
    description:
      "Deep cross-border expertise in Kenya, Uganda, Tanzania and Rwanda. We navigate multi-jurisdiction compliance with ease, enabling seamless regional expansion.",
    accent: "#d4a017",
  },
];

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
      style={{ zIndex: 2 }}
    >
      {/* Ambient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(212, 160, 23, 0.04) 0%, transparent 60%)",
          zIndex: 0,
        }}
      />

      <div
        className="max-w-7xl mx-auto px-6 lg:px-8"
        style={{ position: "relative", zIndex: 1 }}
      >
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="reveal">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
              style={{
                background: "rgba(0, 102, 255, 0.08)",
                border: "1px solid rgba(0, 102, 255, 0.2)",
                color: "#3385ff",
                fontFamily: "var(--font-space-grotesk)",
              }}
            >
              Why Gladsam
            </div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                letterSpacing: "-0.02em",
                color: "#f0f4ff",
              }}
            >
              Built for the{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #3385ff, #d4a017)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Elite
              </span>
            </h2>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "#8899bb" }}
            >
              We are not your typical accounting firm. Gladsam is a new breed
              — combining the gravitas of traditional financial expertise with
              the velocity and precision of modern technology.
            </p>
          </div>

          <div className="reveal" style={{ transitionDelay: "200ms" }}>
            {/* Feature highlight card */}
            <div
              className="glass-card p-8 relative overflow-hidden"
              style={{ border: "1px solid rgba(212, 160, 23, 0.15)" }}
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20"
                style={{
                  background:
                    "radial-gradient(circle, rgba(212, 160, 23, 0.6), transparent)",
                  transform: "translate(30%, -30%)",
                  filter: "blur(20px)",
                }}
              />
              <div className="relative z-10">
                <div
                  className="text-sm font-semibold tracking-widest uppercase mb-4"
                  style={{ color: "#d4a017", fontFamily: "var(--font-space-grotesk)" }}
                >
                  Our Promise
                </div>
                <blockquote
                  className="text-xl md:text-2xl font-semibold leading-relaxed mb-6"
                  style={{ color: "#f0f4ff", fontFamily: "var(--font-space-grotesk)" }}
                >
                  &ldquo;We don&apos;t just crunch numbers — we architect
                  financial strategies that create lasting competitive
                  advantage.&rdquo;
                </blockquote>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{
                      background: "linear-gradient(135deg, #0066ff, #d4a017)",
                      color: "white",
                    }}
                  >
                    GS
                  </div>
                  <div>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "#f0f4ff" }}
                    >
                      Gladsam Leadership
                    </div>
                    <div className="text-xs" style={{ color: "#8899bb" }}>
                      Nairobi, Kenya
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Value Proposition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {propositions.map((prop, index) => (
            <div
              key={prop.title}
              className="glass-card p-6 group hover:scale-105 transition-all duration-300 reveal cursor-default"
              style={{
                transitionDelay: `${index * 80}ms`,
                position: "relative",
                overflow: "hidden",
                border: `1px solid rgba(255,255,255,0.05)`,
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{
                  background: `radial-gradient(ellipse at top left, ${prop.accent}15 0%, transparent 60%)`,
                  pointerEvents: "none",
                }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: `${prop.accent}15`,
                    border: `1px solid ${prop.accent}30`,
                  }}
                >
                  {prop.icon}
                </div>

                <h3
                  className="text-lg font-bold mb-3"
                  style={{
                    color: "#f0f4ff",
                    fontFamily: "var(--font-space-grotesk)",
                  }}
                >
                  {prop.title}
                </h3>

                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#8899bb", lineHeight: "1.7" }}
                >
                  {prop.description}
                </p>
              </div>

              {/* Bottom border on hover */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{
                  background: `linear-gradient(90deg, ${prop.accent}, transparent)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
