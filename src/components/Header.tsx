"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(8, 10, 15, 0.85)"
            : "rgba(8, 10, 15, 0.3)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: scrolled
            ? "1px solid rgba(0, 102, 255, 0.15)"
            : "1px solid transparent",
          boxShadow: scrolled
            ? "0 4px 40px rgba(0, 0, 0, 0.4)"
            : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-3 group"
            >
              {/* Logo Icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0, 102, 255, 0.3), rgba(212, 160, 23, 0.2))",
                  border: "1px solid rgba(0, 102, 255, 0.3)",
                  boxShadow: "0 0 20px rgba(0, 102, 255, 0.2)",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 3h7v7H3V3zM14 3h7v7h-7V3zM3 14h7v7H3v-7zM14 17.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z"
                    stroke="url(#logo-grad)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient
                      id="logo-grad"
                      x1="3"
                      y1="3"
                      x2="21"
                      y2="21"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#3385ff" />
                      <stop offset="1" stopColor="#d4a017" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="text-xl font-bold tracking-wider"
                  style={{
                    fontFamily: "var(--font-space-grotesk)",
                    background:
                      "linear-gradient(135deg, #f0f4ff 0%, #3385ff 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  GLADSAM
                </span>
                <span
                  className="text-xs tracking-widest"
                  style={{ color: "#d4a017", fontSize: "9px" }}
                >
                  ACCOUNTANTS & CONSULTANTS
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="nav-link text-sm font-medium tracking-wide cursor-pointer"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => handleNavClick("#contact")}
                className="btn-primary px-6 py-2.5 text-sm font-semibold tracking-wide relative z-10"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                <span className="relative z-10">Get a Consultation</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg"
              style={{ border: "1px solid rgba(0, 102, 255, 0.2)" }}
              aria-label="Toggle menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className="h-0.5 bg-blue-400 transition-all duration-300 origin-left"
                  style={{
                    transform: menuOpen ? "rotate(45deg) translateY(0)" : "none",
                  }}
                />
                <span
                  className="h-0.5 bg-blue-400 transition-all duration-300"
                  style={{ opacity: menuOpen ? 0 : 1 }}
                />
                <span
                  className="h-0.5 bg-blue-400 transition-all duration-300 origin-left"
                  style={{
                    transform: menuOpen
                      ? "rotate(-45deg) translateY(0)"
                      : "none",
                  }}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-300"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          background: "rgba(8, 10, 15, 0.97)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="text-2xl font-semibold text-white/80 hover:text-white transition-colors"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                transitionDelay: `${i * 50}ms`,
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="btn-primary px-8 py-3 text-base font-semibold mt-4 relative z-10"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            <span className="relative z-10">Get a Consultation</span>
          </button>
        </div>
      </div>
    </>
  );
}
