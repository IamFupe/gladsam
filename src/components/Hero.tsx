"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  const handleConsultation = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleServices = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.classList.add("visible");
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingTop: "80px" }}
    >
      {/* Background ambient gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ zIndex: 1 }}
      >
        {/* Blue glow top-left */}
        <div
          className="absolute rounded-full animate-pulse-glow"
          style={{
            width: "600px",
            height: "600px",
            top: "-200px",
            left: "-200px",
            background:
              "radial-gradient(circle, rgba(0, 102, 255, 0.12) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Gold glow bottom-right */}
        <div
          className="absolute rounded-full animate-pulse-glow delay-300"
          style={{
            width: "500px",
            height: "500px",
            bottom: "-100px",
            right: "-100px",
            background:
              "radial-gradient(circle, rgba(212, 160, 23, 0.1) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Center subtle glow */}
        <div
          className="absolute rounded-full"
          style={{
            width: "800px",
            height: "400px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(ellipse, rgba(0, 102, 255, 0.06) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div
        ref={heroRef}
        className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 text-center reveal"
        style={{ zIndex: 2 }}
      >
        {/* Pre-headline badge */}
        <div className="flex justify-center mb-8 animate-fade-up">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase"
            style={{
              background: "rgba(0, 102, 255, 0.08)",
              border: "1px solid rgba(0, 102, 255, 0.25)",
              color: "#3385ff",
              fontFamily: "var(--font-space-grotesk)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse-glow"
              style={{ boxShadow: "0 0 6px #3385ff" }}
            />
            Nairobi&apos;s Premier Financial Intelligence Firm
          </div>
        </div>

        {/* Main headline */}
        <h1
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight mb-6 animate-fade-up delay-100"
          style={{
            fontFamily: "var(--font-space-grotesk)",
            letterSpacing: "-0.03em",
          }}
        >
          <span style={{ color: "#f0f4ff" }}>Financial</span>
          <br />
          <span
            style={{
              background:
                "linear-gradient(135deg, #3385ff 0%, #0066ff 40%, #d4a017 80%, #e6b830 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              backgroundSize: "200% 100%",
              animation: "gradient-shift 4s ease infinite",
            }}
          >
            Precision.
          </span>
          <br />
          <span style={{ color: "#8899bb" }}>Elevated.</span>
        </h1>

        {/* Subheadline */}
        <p
          className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-up delay-200"
          style={{ color: "#8899bb", fontFamily: "var(--font-inter)" }}
        >
          Where cutting-edge financial intelligence meets Kenyan business
          excellence. Audit, Tax Advisory, Payroll &amp; Strategic Consultancy
          — engineered for the{" "}
          <span style={{ color: "#d4a017" }}>2026 economy.</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up delay-300">
          <button
            onClick={handleConsultation}
            className="btn-primary px-8 py-4 text-base font-bold tracking-wide w-full sm:w-auto relative z-10"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Your Consultation
              <svg
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </button>
          <button
            onClick={handleServices}
            className="btn-secondary px-8 py-4 text-base font-bold tracking-wide w-full sm:w-auto"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Explore Services
          </button>
        </div>

        {/* Animated stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-up delay-400">
          {[
            { value: "15+", label: "Years of Excellence" },
            { value: "500+", label: "Clients Served" },
            { value: "99%", label: "Compliance Rate" },
            { value: "KSh 2B+", label: "Tax Optimized" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-4 text-center"
              style={{ border: "1px solid rgba(0, 102, 255, 0.1)" }}
            >
              <div
                className="text-2xl md:text-3xl font-black stat-number"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs mt-1 tracking-wide"
                style={{ color: "#8899bb" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center mt-16 animate-float">
          <span className="text-xs tracking-widest mb-3" style={{ color: "#4a5568" }}>
            SCROLL TO EXPLORE
          </span>
          <div
            className="w-px h-12"
            style={{
              background:
                "linear-gradient(180deg, rgba(0, 102, 255, 0.6), transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
