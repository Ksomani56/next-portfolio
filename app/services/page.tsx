import type { Metadata } from "next";
import ServicesSection from "@/components/ui/ServicesSection";

export const metadata: Metadata = {
    title: "Services",
    description: "What I offer — product design, AI systems, and performance engineering.",
};

export default function ServicesPage() {
    return (
        <main style={{ paddingTop: 80 }}>
            <div style={{ padding: "60px 5vw 0" }}>
                <p
                    style={{
                        color: "#A0A0A8",
                        fontSize: "0.7rem",
                        fontFamily: "var(--font-geist-mono), monospace",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        marginBottom: 12,
                    }}
                >
                    Capabilities
                </p>
                <h1
                    style={{
                        fontSize: "clamp(2.5rem, 5vw, 5rem)",
                        fontWeight: 900,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.0,
                        color: "#F5F5F5",
                    }}
                >
                    Services
                </h1>
            </div>
            <ServicesSection />
        </main>
    );
}
