"use client";

import { useEffect, useRef } from "react";

const certifications = [
  { name: "ICPAK", full: "Institute of Certified Public Accountants of Kenya" },
  { name: "ACCA", full: "Association of Chartered Certified Accountants" },
  { name: "CPA (K)", full: "Certified Public Accountants Kenya" },
  { name: "KRA PIN", full: "Kenya Revenue Authority Registered" },
];

const industries = [
  "Financial Services",
  "Real Estate & Construction",
  "Technology & Startups",
  "Manufacturing",
  "NGOs & Non-profits",
  "Healthcare",
  "Retail & FMCG",
  "Hospitality",
];

export default function About() {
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
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
      style={{ zIndex: 2 }}
    >
      {/* Ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 20% 60%, rgba(0, 102, 255, 0.05) 0%, transparent 60%)",
          zIndex: 0,
        }}
      />

      <div
        className="max-w-7xl mx-auto px-6 lg:px-8"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div className="section-divider mb-16" />

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Visual */}
          <div className="reveal order-2 lg:order-1">
            <div className="relative">
              {/* Main card */}
              <div
                className="glass-card p-8 relative overflow-hidden"
                style={{ border: "1px solid rgba(0, 102, 255, 0.12)" }}
              >
                {/* Decorative grid */}
                <div
                  className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(0, 102, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 102, 255, 0.5) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />

                <div className="relative z-10">
                  <div
                    className="text-xs font-semibold tracking-widest uppercase mb-6"
                    style={{ color: "#3385ff", fontFamily: "var(--font-space-grotesk)" }}
                  >
                    Certifications & Affiliations
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {certifications.map((cert) => (
                      <div
                        key={cert.name}
                        className="p-4 rounded-xl group"
                        style={{
                          background: "rgba(0, 102, 255, 0.05)",
                          border: "1px solid rgba(0, 102, 255, 0.12)",
                        }}
                      >
                        <div
                          className="text-lg font-black mb-1"
                          style={{
                            color: "#3385ff",
                            fontFamily: "var(--font-space-grotesk)",
                          }}
                        >
                          {cert.name}
                        </div>
                        <div
                          className="text-xs leading-tight"
                          style={{ color: "#8899bb" }}
                        >
                          {cert.full}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    className="text-xs font-semibold tracking-widest uppercase mb-4"
                    style={{ color: "#d4a017", fontFamily: "var(--font-space-grotesk)" }}
                  >
                    Industries We Serve
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {industries.map((industry) => (
                      <span
                        key={industry}
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: "rgba(212, 160, 23, 0.08)",
                          border: "1px solid rgba(212, 160, 23, 0.2)",
                          color: "#d4a017",
                        }}
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating accent badge */}
              <div
                className="absolute -top-6 -right-6 glass-card px-4 py-3 animate-float"
                style={{
                  border: "1px solid rgba(212, 160, 23, 0.3)",
                  boxShadow: "0 0 30px rgba(212, 160, 23, 0.2)",
                }}
              >
                <div
                  className="text-2xl font-black"
                  style={{
                    color: "#d4a017",
                    fontFamily: "var(--font-space-grotesk)",
                  }}
                >
                  15+
                </div>
                <div className="text-xs" style={{ color: "#8899bb" }}>
                  Years
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="reveal order-1 lg:order-2" style={{ transitionDelay: "200ms" }}>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
              style={{
                background: "rgba(0, 102, 255, 0.08)",
                border: "1px solid rgba(0, 102, 255, 0.2)",
                color: "#3385ff",
                fontFamily: "var(--font-space-grotesk)",
              }}
            >
              About Gladsam
            </div>

            <h2
              className="text-4xl md:text-5xl lg:text-5xl font-black leading-tight mb-8"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                letterSpacing: "-0.02em",
                color: "#f0f4ff",
              }}
            >
              Nairobi&apos;s Most{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #3385ff, #d4a017)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Forward-Thinking
              </span>{" "}
              Accounting Firm
            </h2>

            <div
              className="space-y-4 text-base leading-relaxed"
              style={{ color: "#8899bb" }}
            >
              <p>
                Founded in 2009, Gladsam has quietly become the trusted
                financial intelligence partner for Kenya&apos;s most ambitious
                businesses. We combine ICPAK-certified expertise with a deeply
                tech-forward approach that puts us a decade ahead of the
                traditional firm.
              </p>
              <p>
                Our team of CPA(K), ACCA-qualified accountants and strategic
                advisors have helped hundreds of companies — from agile
                startups in Kilimani to established enterprises on Nairobi
                Stock Exchange — navigate complex financial landscapes with
                clarity and confidence.
              </p>
              <p>
                We believe financial management should be a competitive weapon,
                not just a compliance checkbox. That conviction is what drives
                every engagement we take on.
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <div
                className="flex items-center gap-3 px-5 py-3 rounded-xl"
                style={{
                  background: "rgba(0, 102, 255, 0.08)",
                  border: "1px solid rgba(0, 102, 255, 0.15)",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="#3385ff" strokeWidth="1.5"/>
                  <circle cx="12" cy="10" r="3" stroke="#3385ff" strokeWidth="1.5"/>
                </svg>
                <div>
                  <div className="text-xs font-semibold" style={{ color: "#f0f4ff" }}>
                    Nairobi, Kenya
                  </div>
                  <div className="text-xs" style={{ color: "#8899bb" }}>
                    Westlands Business District
                  </div>
                </div>
              </div>
              <div
                className="flex items-center gap-3 px-5 py-3 rounded-xl"
                style={{
                  background: "rgba(212, 160, 23, 0.08)",
                  border: "1px solid rgba(212, 160, 23, 0.15)",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#d4a017" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div>
                  <div className="text-xs font-semibold" style={{ color: "#f0f4ff" }}>
                    ICPAK Registered
                  </div>
                  <div className="text-xs" style={{ color: "#8899bb" }}>
                    Licensed & Regulated
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="section-divider mt-16" />
      </div>
    </section>
  );
}
