"use client";

import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
      style={{ zIndex: 2 }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(0, 102, 255, 0.08) 0%, transparent 60%)",
          zIndex: 0,
        }}
      />

      <div
        className="max-w-7xl mx-auto px-6 lg:px-8"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div className="section-divider mb-16" />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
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
              Get in Touch
            </div>

            <h2
              className="text-4xl md:text-5xl font-black leading-tight mb-6"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                letterSpacing: "-0.02em",
                color: "#f0f4ff",
              }}
            >
              Start Your{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #3385ff, #d4a017)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Free Consultation
              </span>
            </h2>

            <p
              className="text-base leading-relaxed mb-10"
              style={{ color: "#8899bb" }}
            >
              Ready to transform your financial operations? Our senior advisors
              will review your specific situation and outline exactly how
              Gladsam can add measurable value to your business.
            </p>

            {/* Contact Details */}
            <div className="space-y-4">
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="#3385ff" strokeWidth="1.5"/>
                      <circle cx="12" cy="10" r="3" stroke="#3385ff" strokeWidth="1.5"/>
                    </svg>
                  ),
                  label: "Office Address",
                  value: "Delta Westlands, Westlands Business District, Nairobi, Kenya",
                  color: "#3385ff",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.1 0h3a2 2 0 012 1.72c.127.96.36 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0122 14.92z" stroke="#d4a017" strokeWidth="1.5"/>
                    </svg>
                  ),
                  label: "Phone",
                  value: "+254 700 000 000",
                  color: "#d4a017",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#3385ff" strokeWidth="1.5"/>
                      <polyline points="22,6 12,13 2,6" stroke="#3385ff" strokeWidth="1.5"/>
                    </svg>
                  ),
                  label: "Email",
                  value: "info@gladsam.co.ke",
                  color: "#3385ff",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="#d4a017" strokeWidth="1.5"/>
                      <polyline points="12,6 12,12 16,14" stroke="#d4a017" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  ),
                  label: "Business Hours",
                  value: "Mon – Fri: 8:00am – 6:00pm EAT",
                  color: "#d4a017",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: `${item.color}12`,
                      border: `1px solid ${item.color}25`,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      className="text-xs font-semibold tracking-wide mb-1"
                      style={{ color: item.color, fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {item.label}
                    </div>
                    <div className="text-sm" style={{ color: "#8899bb" }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal" style={{ transitionDelay: "200ms" }}>
            <div
              className="glass-card p-8"
              style={{ border: "1px solid rgba(0, 102, 255, 0.12)" }}
            >
              {submitted ? (
                <div className="text-center py-12">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(0, 102, 255, 0.2), rgba(212, 160, 23, 0.1))",
                      border: "1px solid rgba(0, 102, 255, 0.3)",
                    }}
                  >
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        stroke="#3385ff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{
                      color: "#f0f4ff",
                      fontFamily: "var(--font-space-grotesk)",
                    }}
                  >
                    Message Received
                  </h3>
                  <p style={{ color: "#8899bb" }}>
                    Our senior advisors will reach out within one business day
                    to schedule your consultation. Expect excellence.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div
                    className="text-lg font-bold mb-6"
                    style={{
                      color: "#f0f4ff",
                      fontFamily: "var(--font-space-grotesk)",
                    }}
                  >
                    Book a Free Consultation
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-xs font-medium mb-2"
                        style={{ color: "#8899bb" }}
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        className="form-input w-full px-4 py-3 text-sm"
                        placeholder="John Kamau"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-medium mb-2"
                        style={{ color: "#8899bb" }}
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            email: e.target.value,
                          }))
                        }
                        className="form-input w-full px-4 py-3 text-sm"
                        placeholder="john@company.co.ke"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-xs font-medium mb-2"
                      style={{ color: "#8899bb" }}
                    >
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={formState.company}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          company: e.target.value,
                        }))
                      }
                      className="form-input w-full px-4 py-3 text-sm"
                      placeholder="Your Company Ltd"
                    />
                  </div>

                  <div>
                    <label
                      className="block text-xs font-medium mb-2"
                      style={{ color: "#8899bb" }}
                    >
                      Service Required
                    </label>
                    <select
                      value={formState.service}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          service: e.target.value,
                        }))
                      }
                      className="form-input w-full px-4 py-3 text-sm appearance-none"
                      style={{ color: formState.service ? "#f0f4ff" : "#4a5568" }}
                    >
                      <option value="" style={{ background: "#0d1117" }}>
                        Select a service...
                      </option>
                      <option value="audit" style={{ background: "#0d1117" }}>
                        Audit & Assurance
                      </option>
                      <option value="tax" style={{ background: "#0d1117" }}>
                        Tax Advisory
                      </option>
                      <option value="payroll" style={{ background: "#0d1117" }}>
                        Payroll Management
                      </option>
                      <option value="advisory" style={{ background: "#0d1117" }}>
                        Business Advisory
                      </option>
                      <option value="other" style={{ background: "#0d1117" }}>
                        Other / Multiple Services
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      className="block text-xs font-medium mb-2"
                      style={{ color: "#8899bb" }}
                    >
                      Tell Us About Your Needs
                    </label>
                    <textarea
                      rows={4}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          message: e.target.value,
                        }))
                      }
                      className="form-input w-full px-4 py-3 text-sm resize-none"
                      placeholder="Briefly describe your business and what you need help with..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full px-6 py-4 text-base font-bold tracking-wide relative z-10 disabled:opacity-70"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <div
                            className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Request Consultation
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
                        </>
                      )}
                    </span>
                  </button>

                  <p
                    className="text-xs text-center"
                    style={{ color: "#4a5568" }}
                  >
                    No spam. No pressure. 100% confidential. Response within 1
                    business day.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
