import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    padding: "80px",
                    backgroundColor: "#0E0E10",
                    fontFamily: "system-ui, sans-serif",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Background gradient */}
                <div
                    style={{
                        position: "absolute",
                        top: "-20%",
                        left: "40%",
                        width: 700,
                        height: 700,
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)",
                    }}
                />

                {/* Logo */}
                <p
                    style={{
                        fontSize: 18,
                        color: "#A0A0A8",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        marginBottom: 40,
                        fontFamily: "monospace",
                    }}
                >
                    portfolio<span style={{ color: "#7C3AED" }}>.</span>
                </p>

                {/* Headline */}
                <h1
                    style={{
                        fontSize: 80,
                        fontWeight: 900,
                        lineHeight: 0.95,
                        letterSpacing: "-0.035em",
                        color: "#F5F5F5",
                        marginBottom: 32,
                        maxWidth: 800,
                    }}
                >
                    Crafting{" "}
                    <span
                        style={{
                            background: "linear-gradient(135deg, #7C3AED, #4F46E5, #06B6D4)",
                            WebkitBackgroundClip: "text",
                            color: "transparent",
                        }}
                    >
                        expressive
                    </span>{" "}
                    digital worlds.
                </h1>

                <p style={{ fontSize: 22, color: "#A0A0A8", fontWeight: 300, maxWidth: 600 }}>
                    Creative developer & designer — motion, interaction, and beautiful software.
                </p>
            </div>
        ),
        { ...size }
    );
}
