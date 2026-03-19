"use client";

import dynamic from "next/dynamic";

const PlexusBackground = dynamic(
  () => import("@/components/PlexusBackground"),
  { ssr: false, loading: () => null }
);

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

export default function ClientShell() {
  return (
    <>
      <PlexusBackground />
      <Header />
    </>
  );
}
