import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import WhyUs from "@/components/WhyUs";
import About from "@/components/About";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Lazy-load the canvas background for performance
const PlexusBackground = dynamic(() => import("@/components/PlexusBackground"), {
  ssr: false,
  loading: () => null,
});

const Header = dynamic(() => import("@/components/Header"), {
  ssr: false,
  loading: () => (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-20"
      style={{
        background: "rgba(8, 10, 15, 0.3)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    />
  ),
});

export default function Home() {
  return (
    <main
      className="relative min-h-screen"
      style={{ background: "#080a0f" }}
    >
      {/* Interactive Plexus Background */}
      <PlexusBackground />

      {/* Sticky Header */}
      <Header />

      {/* Page Sections */}
      <div className="relative" style={{ zIndex: 2 }}>
        <Hero />
        <Services />
        <Stats />
        <WhyUs />
        <About />
        <Team />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
