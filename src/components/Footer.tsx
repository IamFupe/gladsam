"use client";

const footerLinks = {
  Services: [
    "Audit & Assurance",
    "Tax Advisory",
    "Payroll Management",
    "Business Advisory",
  ],
  Company: ["About Us", "Our Team", "Careers", "Press"],
  Resources: ["Insights Blog", "Tax Calendar", "KRA Updates", "Downloads"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer
      className="relative"
      style={{
        zIndex: 2,
        borderTop: "1px solid rgba(0, 102, 255, 0.1)",
      }}
    >
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0, 102, 255, 0.3), rgba(212, 160, 23, 0.2))",
                  border: "1px solid rgba(0, 102, 255, 0.3)",
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 3h7v7H3V3zM14 3h7v7h-7V3zM3 14h7v7H3v-7zM14 17.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z"
                    stroke="url(#footer-logo-grad)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient
                      id="footer-logo-grad"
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
            </div>

            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: "#8899bb" }}
            >
              Nairobi&apos;s premier accounting and consultancy firm. Where
              financial intelligence meets elite execution.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {["LinkedIn", "Twitter", "Facebook"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(0, 102, 255, 0.08)",
                    border: "1px solid rgba(0, 102, 255, 0.15)",
                    color: "#3385ff",
                  }}
                  aria-label={social}
                >
                  <span className="text-xs font-bold">
                    {social.charAt(0)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-xs font-semibold tracking-widest uppercase mb-5"
                style={{
                  color: "#d4a017",
                  fontFamily: "var(--font-space-grotesk)",
                }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors duration-200 hover:text-blue-400"
                      style={{ color: "#8899bb" }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "#4a5568" }}>
            © {new Date().getFullYear()} Gladsam Accountants & Consultants. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs" style={{ color: "#4a5568" }}>
              Registered in Kenya | ICPAK Member
            </span>
            <div
              className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(0, 102, 255, 0.06)",
                border: "1px solid rgba(0, 102, 255, 0.12)",
                color: "#3385ff",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-green-400"
                style={{ boxShadow: "0 0 6px #22c55e" }}
              />
              All Systems Operational
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
