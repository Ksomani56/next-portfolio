import type { Metadata } from "next";
import HeroSection from "@/components/ui/HeroSection";
import CinematicWorkGrid from "@/components/ui/CinematicWorkGrid";
import ServicesSection from "@/components/ui/ServicesSection";
import ManifestoSection from "@/components/ui/ManifestoSection";
import InteractiveType from "@/components/ui/InteractiveType";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Creative developer and designer — crafting expressive digital experiences.",
};

export default function HomePage() {
  return (
    <main style={{ backgroundColor: "#050505" }}>
      <HeroSection />

      {/* Cinematic Full-Width Sections replacing the old grid */}
      <CinematicWorkGrid />

      <ServicesSection />
      <ManifestoSection />
      <InteractiveType />
    </main>
  );
}
