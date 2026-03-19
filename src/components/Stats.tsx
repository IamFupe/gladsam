"use client";

import { useEffect, useRef, useState } from "react";

interface StatItem {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  description: string;
  color: string;
}

const stats: StatItem[] = [
  {
    value: 15,
    suffix: "+",
    label: "Years of Excellence",
    description: "Serving Kenya's business community since 2009",
    color: "#3385ff",
  },
  {
    value: 500,
    suffix: "+",
    label: "Clients Served",
    description: "From startups to listed enterprises across East Africa",
    color: "#d4a017",
  },
  {
    value: 99,
    suffix: "%",
    label: "Compliance Rate",
    description: "Flawless regulatory track record with KRA and beyond",
    color: "#3385ff",
  },
  {
    value: 2,
    suffix: "B+",
    prefix: "KSh ",
    label: "Tax Optimized",
    description: "Legally retained for clients through strategic advisory",
    color: "#d4a017",
  },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function StatCard({ stat, startCount }: { stat: StatItem; startCount: boolean }) {
  const count = useCountUp(stat.value, 2000, startCount);

  return (
    <div
      className="glass-card p-8 text-center group hover:scale-105 transition-transform duration-300"
      style={{
        position: "relative",
        overflow: "hidden",
        border: `1px solid rgba(${stat.color === "#3385ff" ? "51, 133, 255" : "212, 160, 23"}, 0.12)`,
      }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${stat.color}15 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div className="relative z-10">
        {/* Number */}
        <div
          className="text-5xl lg:text-6xl font-black mb-3"
          style={{
            fontFamily: "var(--font-space-grotesk)",
            background: `linear-gradient(135deg, ${stat.color}, ${stat.color === "#3385ff" ? "#66a3ff" : "#f0cc6a"})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: `drop-shadow(0 0 20px ${stat.color}60)`,
          }}
        >
          {stat.prefix || ""}{count}
          {stat.suffix}
        </div>

        {/* Label */}
        <div
          className="text-lg font-bold mb-2"
          style={{
            color: "#f0f4ff",
            fontFamily: "var(--font-space-grotesk)",
          }}
        >
          {stat.label}
        </div>

        {/* Description */}
        <p className="text-sm" style={{ color: "#8899bb" }}>
          {stat.description}
        </p>

        {/* Bottom accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)`,
          }}
        />
      </div>
    </div>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStartCount(true);
          entries[0].target.classList.add("visible");
        }
      },
      { threshold: 0.3 }
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);
    const reveals = el?.querySelectorAll(".reveal");
    reveals?.forEach((r) => observer.observe(r));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
      style={{ zIndex: 2 }}
    >
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ zIndex: 0 }}
      >
        <div
          className="absolute"
          style={{
            width: "600px",
            height: "2px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background:
              "linear-gradient(90deg, transparent, rgba(0, 102, 255, 0.3), rgba(212, 160, 23, 0.3), transparent)",
            filter: "blur(1px)",
          }}
        />
      </div>

      <div
        className="max-w-7xl mx-auto px-6 lg:px-8"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div className="section-divider mb-16" />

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
            The Numbers
          </div>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              letterSpacing: "-0.02em",
              color: "#f0f4ff",
            }}
          >
            Performance That{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #3385ff, #d4a017)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Speaks Volumes
            </span>
          </h2>
          <p className="text-lg" style={{ color: "#8899bb" }}>
            Measured results for real businesses across Kenya and East Africa.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} startCount={startCount} />
          ))}
        </div>

        <div className="section-divider mt-16" />
      </div>
    </section>
  );
}
