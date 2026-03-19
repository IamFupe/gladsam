import ClientShell from "@/components/ClientShell";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import WhyUs from "@/components/WhyUs";
import About from "@/components/About";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main
      className="relative min-h-screen"
      style={{ background: "#080a0f" }}
    >
      {/* Client-only: Plexus canvas + sticky header */}
      <ClientShell />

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
