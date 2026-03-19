import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gladsam | Premium Accounting & Consultancy — Nairobi, Kenya",
  description:
    "Gladsam is a premier accounting and business consultancy firm in Nairobi, Kenya. We deliver world-class audit, tax advisory, payroll management, and financial consulting services for forward-thinking businesses.",
  keywords:
    "accounting firm nairobi, audit kenya, tax advisory kenya, payroll management, business consultancy kenya, gladsam",
  openGraph: {
    title: "Gladsam | Premium Accounting & Consultancy",
    description:
      "World-class accounting and consultancy services for Kenyan businesses. Audit, Tax, Payroll & Advisory.",
    url: "https://gladsam.co.ke",
    siteName: "Gladsam",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gladsam | Premium Accounting & Consultancy",
    description:
      "World-class accounting and consultancy services for Kenyan businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased font-[var(--font-inter)] bg-[#080a0f] text-[#f0f4ff]`}
      >
        {children}
      </body>
    </html>
  );
}
