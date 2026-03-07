import type { Metadata } from "next";
import CinematicWorkGrid from "@/components/ui/CinematicWorkGrid";

export const metadata: Metadata = {
    title: "Work",
    description: "Selected projects across web apps, AI systems, and design engineering.",
};

export default function WorkPage() {
    return (
        <main
            style={{
                backgroundColor: "#050505", // Cinematic dark backdrop
                minHeight: "100vh",
            }}
        >
            {/* Page header */}
            <div
                style={{
                    padding: "clamp(120px, 15vh, 180px) 5vw clamp(40px, 5vw, 72px)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    position: "relative",
                    zIndex: 10,
                    backgroundColor: "#050505", // ensures header blocks scrolling content behind it
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 16,
                    }}
                >
                    <h1
                        style={{
                            fontSize: "clamp(3rem, 7vw, 7rem)",
                            fontWeight: 900,
                            letterSpacing: "-0.035em",
                            lineHeight: 0.95,
                            color: "#F5F5F5",
                        }}
                    >
                        Selected
                        <br />
                        <span
                            style={{
                                background: "linear-gradient(135deg, #7C3AED, #4F46E5, #06B6D4)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            Work.
                        </span>
                    </h1>
                    <p
                        style={{
                            color: "#A0A0A8",
                            fontSize: "0.95rem",
                            lineHeight: 1.7,
                            maxWidth: 360,
                            fontWeight: 300,
                            paddingBottom: 8,
                        }}
                    >
                        A curated set of projects spanning product, AI, and systems — built to last.
                    </p>
                </div>
            </div>

            {/* Cinematic Full-Width Sections */}
            <CinematicWorkGrid />
        </main>
    );
}
