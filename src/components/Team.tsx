"use client";

import { useEffect, useRef } from "react";

const team = [
  {
    initials: "GM",
    name: "Grace Mwangi",
    role: "Managing Partner",
    quals: "CPA(K) | ACCA | MBA Finance",
    bio: "15+ years in Big Four audit and advisory. Former Senior Manager at Deloitte East Africa, now leading Gladsam's strategic vision.",
    color: "#3385ff",
  },
  {
    initials: "DK",
    name: "David Kariuki",
    role: "Tax Partner",
    quals: "CPA(K) | LLB | Tax Law Specialist",
    bio: "Deep expertise in KRA dispute resolution, international tax planning, and transfer pricing. Former KRA tax auditor with inside-out regulatory insight.",
    color: "#d4a017",
  },
  {
    initials: "AN",
    name: "Amina Njoroge",
    role: "Head of Payroll & Compliance",
    quals: "CPA(K) | CIPD | HR Analytics",
    bio: "Manages payroll for 50+ companies across Kenya. Specialist in NSSF, NHIF, and labour law compliance with zero-error track record.",
    color: "#66a3ff",
  },
  {
    initials: "SM",
    name: "Samuel Mutua",
    role: "Advisory Director",
    quals: "CFA | MBA | ACCA",
    bio: "10+ years in financial modeling, M&A due diligence, and business valuation. Has advised over 30 transactions valued above KSh 500M.",
    color: "#e6b830",
  },
];

export default function Team() {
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
      id="team"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
      style={{ zIndex: 2 }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 70% 30%, rgba(0, 102, 255, 0.04) 0%, transparent 60%)",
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
              background: "rgba(212, 160, 23, 0.08)",
              border: "1px solid rgba(212, 160, 23, 0.2)",
              color: "#d4a017",
              fontFamily: "var(--font-space-grotesk)",
            }}
          >
            The Team
          </div>
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              letterSpacing: "-0.02em",
              color: "#f0f4ff",
            }}
          >
            Minds Behind{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #3385ff, #d4a017)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              the Precision
            </span>
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "#8899bb" }}
          >
            A curated team of Kenya&apos;s finest financial professionals,
            united by a singular obsession: your success.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={member.name}
              className="team-card glass-card p-6 group reveal"
              style={{
                transitionDelay: `${index * 100}ms`,
                position: "relative",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse at top center, ${member.color}18 0%, transparent 70%)`,
                  pointerEvents: "none",
                }}
              />

              {/* Top border */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${member.color}80, transparent)`,
                  opacity: 0.6,
                }}
              />

              <div className="relative z-10">
                {/* Avatar */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center font-black text-xl mb-5"
                  style={{
                    background: `linear-gradient(135deg, ${member.color}30, ${member.color}10)`,
                    border: `1px solid ${member.color}40`,
                    color: member.color,
                    fontFamily: "var(--font-space-grotesk)",
                    boxShadow: `0 0 20px ${member.color}20`,
                  }}
                >
                  {member.initials}
                </div>

                {/* Name */}
                <h3
                  className="text-lg font-bold mb-1"
                  style={{ color: "#f0f4ff", fontFamily: "var(--font-space-grotesk)" }}
                >
                  {member.name}
                </h3>

                {/* Role */}
                <div
                  className="text-sm font-semibold mb-2"
                  style={{ color: member.color }}
                >
                  {member.role}
                </div>

                {/* Qualifications */}
                <div
                  className="text-xs mb-4 pb-4 font-medium"
                  style={{
                    color: "#4a5568",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    fontFamily: "var(--font-space-grotesk)",
                  }}
                >
                  {member.quals}
                </div>

                {/* Bio */}
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "#8899bb", lineHeight: "1.7" }}
                >
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
