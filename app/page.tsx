import type { Metadata } from "next";
import HeroSection from "@/components/ui/HeroSection";
import SelectedWork from "@/components/ui/SelectedWork";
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
    <main>
      <HeroSection />
      <SelectedWork />
      <ServicesSection />
      <ManifestoSection />
      <InteractiveType />
    </main>
  );
}
