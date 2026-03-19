"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    id: "audit",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="url(#audit-grad)" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="9" y="3" width="6" height="4" rx="1" stroke="url(#audit-grad)" strokeWidth="1.5"/>
        <path d="M9 12l2 2 4-4" stroke="url(#audit-grad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="audit-grad" x1="5" y1="3" x2="19" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3385ff"/><stop offset="1" stopColor="#0066ff"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Audit & Assurance",
    tagline: "Zero tolerance for inaccuracy",
    description:
      "Comprehensive external and internal audit services that provide stakeholders with absolute confidence in your financial integrity. Fully compliant with IFRS and Kenya GAAP.",
    features: ["External Audit", "Internal Controls Review", "Forensic Audit", "IFRS Compliance"],
    color: "#0066ff",
    glow: "rgba(0, 102, 255, 0.3)",
  },
  {
    id: "tax",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="url(#tax-grad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="url(#tax-grad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="tax-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#d4a017"/><stop offset="1" stopColor="#e6b830"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Tax Advisory",
    tagline: "Maximize retention, minimize exposure",
    description:
      "Strategic tax planning and compliance services that legally optimize your tax position. Expert guidance on KRA obligations, VAT, PAYE, and corporate tax structures.",
    features: ["Corporate Tax Planning", "KRA Compliance", "VAT Optimization", "Transfer Pricing"],
    color: "#d4a017",
    glow: "rgba(212, 160, 23, 0.3)",
  },
  {
    id: "payroll",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="5" width="20" height="14" rx="2" stroke="url(#payroll-grad)" strokeWidth="1.5"/>
        <path d="M2 10h20" stroke="url(#payroll-grad)" strokeWidth="1.5"/>
        <path d="M6 15h4M14 15h4" stroke="url(#payroll-grad)" strokeWidth="1.5" strokeLinecap="round"/>
        <defs>
          <linearGradient id="payroll-grad" x1="2" y1="5" x2="22" y2="19" gradientUnits="userSpaceOnUse">
            <stop stopColor="#66a3ff"/><stop offset="1" stopColor="#3385ff"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Payroll Management",
    tagline: "Precision compensation, zero delays",
    description:
      "End-to-end payroll processing with full NSSF, NHIF, and PAYE compliance. Automated, accurate, and delivered on time — every cycle, without exception.",
    features: ["Automated Processing", "NSSF & NHIF Compliance", "PAYE Management", "Payslip Generation"],
    color: "#3385ff",
    glow: "rgba(51, 133, 255, 0.3)",
  },
  {
    id: "advisory",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="url(#advisory-grad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="advisory-grad" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#d4a017"/><stop offset="1" stopColor="#3385ff"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Business Advisory",
    tagline: "Strategic intelligence for growth",
    description:
      "High-level strategic and financial advisory that transforms your business trajectory. From startup structuring to enterprise-scale financial modeling and M&A support.",
    features: ["Financial Modeling", "Business Structuring", "M&A Advisory", "Risk Management"],
    color: "#e6b830",
    glow: "rgba(230, 184, 48, 0.3)",
  },
];

export default function Services() {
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
      id="services"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
      style={{ zIndex: 2 }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
            style={{
              background: "rgba(212, 160, 23, 0.08)",
              border: "1px solid rgba(212, 160, 23, 0.2)",
              color: "#d4a017",
              fontFamily: "var(--font-space-grotesk)",
            }}
          >
            Our Expertise
          </div>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-6"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              letterSpacing: "-0.02em",
              color: "#f0f4ff",
            }}
          >
            Services Built for the{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #3385ff 0%, #d4a017 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Modern Economy
            </span>
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#8899bb" }}
          >
            Four pillars of financial excellence, precision-engineered for
            Kenyan businesses that refuse to settle for ordinary.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`service-card glass-card p-8 group cursor-pointer reveal`}
              style={{
                transitionDelay: `${index * 100}ms`,
                animationDelay: `${index * 100}ms`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Hover glow background */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse at top left, ${service.glow} 0%, transparent 60%)`,
                  pointerEvents: "none",
                }}
              />

              {/* Top border accent */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
                }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-6 inline-block">
                  <div
                    className="icon-ring w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{
                      background: `rgba(${service.id === "audit" ? "0, 102, 255" : service.id === "tax" ? "212, 160, 23" : service.id === "payroll" ? "51, 133, 255" : "230, 184, 48"}, 0.1)`,
                      border: `1px solid rgba(${service.id === "audit" ? "0, 102, 255" : service.id === "tax" ? "212, 160, 23" : service.id === "payroll" ? "51, 133, 255" : "230, 184, 48"}, 0.25)`,
                      boxShadow: `0 0 20px ${service.glow}`,
                    }}
                  >
                    {service.icon}
                  </div>
                </div>

                {/* Tagline */}
                <div
                  className="text-xs font-semibold tracking-widest uppercase mb-3"
                  style={{ color: service.color, fontFamily: "var(--font-space-grotesk)" }}
                >
                  {service.tagline}
                </div>

                {/* Title */}
                <h3
                  className="text-2xl font-bold mb-4 text-white"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: "#8899bb", lineHeight: "1.75" }}
                >
                  {service.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-xs"
                      style={{ color: "#8899bb" }}
                    >
                      <div
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: service.color }}
                      />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-6 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <button
                    onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                    className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all duration-300"
                    style={{ color: service.color }}
                  >
                    Learn More
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
