"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation, type Variants } from "framer-motion";
import dynamic from "next/dynamic";
import MagneticButton from "@/components/ui/MagneticButton";

const FloatingShapes = dynamic(() => import("@/components/ui/FloatingShapes"), { ssr: false });
const BackgroundGrid = dynamic(() => import("@/components/ui/BackgroundGrid"), { ssr: false });

/* ─── Word-by-word text reveal ───────────────────────────────── */
function SplitReveal({
    text,
    delay = 0,
    gradient = false,
}: {
    text: string;
    delay?: number;
    gradient?: boolean;
}) {
    const words = text.split(" ");
    return (
        <span
            style={{
                display: "inline-flex",
                flexWrap: "wrap",
                columnGap: "0.28em",
                ...(gradient
                    ? {
                        background: "linear-gradient(135deg, #7C3AED, #4F46E5, #06B6D4)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                    }
                    : {}),
            }}
        >
            {words.map((word, i) => (
                <span key={i} style={{ display: "inline-block", overflow: "hidden" }}>
                    <motion.span
                        style={{ display: "inline-block" }}
                        initial={{ y: "110%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        transition={{
                            duration: 0.85,
                            delay: delay + i * 0.07,
                            ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                        }}
                    >
                        {word}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}

/* ─── Pulsing availability badge ─────────────────────────────── */
function AvailabilityBadge() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                borderRadius: "9999px",
                border: "1px solid rgba(255,255,255,0.1)",
                backgroundColor: "rgba(255,255,255,0.04)",
                color: "#A0A0A8",
                fontSize: "0.7rem",
                fontFamily: "var(--font-geist-mono), monospace",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "36px",
            }}
        >
            <span style={{ position: "relative", display: "inline-flex", width: 8, height: 8 }}>
                <motion.span
                    animate={{ scale: [1, 2, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "9999px",
                        backgroundColor: "#7C3AED",
                    }}
                />
                <span
                    style={{
                        position: "relative",
                        display: "inline-flex",
                        width: 8,
                        height: 8,
                        borderRadius: "9999px",
                        backgroundColor: "#7C3AED",
                    }}
                />
            </span>
            Available for projects
        </motion.div>
    );
}

/* ─── Main HeroSection ────────────────────────────────────────── */
export default function HeroSection() {
    return (
        <section
            style={{
                position: "relative",
                minHeight: "100svh",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                justifyContent: "center",
                padding: "100px 5vw 80px",
                overflow: "hidden",
            }}
        >
            {/* Animated dot grid layer */}
            <BackgroundGrid />

            {/* Floating abstract shapes */}
            <FloatingShapes />

            {/* Top gradient line */}
            <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 1,
                    background: "linear-gradient(90deg, rgba(124,58,237,0.7), rgba(79,70,229,0.3), transparent)",
                    transformOrigin: "left",
                    zIndex: 1,
                }}
            />

            {/* Content */}
            <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1100 }}>
                <AvailabilityBadge />

                {/* Headline */}
                <h1
                    style={{
                        fontSize: "clamp(3rem, 9vw, 8.5rem)",
                        fontWeight: 900,
                        lineHeight: 0.92,
                        letterSpacing: "-0.035em",
                        marginBottom: "32px",
                        color: "#F5F5F5",
                    }}
                >
                    <span style={{ display: "block" }}>
                        <SplitReveal text="Crafting" delay={0} />
                    </span>
                    <span style={{ display: "block" }}>
                        <SplitReveal text="expressive" delay={0.15} gradient />
                    </span>
                    <span style={{ display: "block" }}>
                        <SplitReveal text="digital worlds." delay={0.3} />
                    </span>
                </h1>

                {/* Sub copy */}
                <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                    style={{
                        color: "#A0A0A8",
                        fontSize: "clamp(1rem, 1.5vw, 1.2rem)",
                        lineHeight: 1.7,
                        maxWidth: 480,
                        marginBottom: "52px",
                        fontWeight: 300,
                    }}
                >
                    I&apos;m a creative developer and designer specialising in motion,
                    interaction, and the craft of beautiful software.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                    style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}
                >
                    <MagneticButton href="/work" variant="solid">
                        View Selected Work
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ display: "inline-block" }}>
                            <path d="M2 7.5h11M9 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </MagneticButton>
                    <MagneticButton href="/about" variant="outline">
                        About Me
                    </MagneticButton>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                style={{
                    position: "absolute",
                    bottom: 40,
                    left: "5vw",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    zIndex: 2,
                }}
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        width: 22,
                        height: 34,
                        borderRadius: 9999,
                        border: "1px solid rgba(255,255,255,0.15)",
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "center",
                        paddingTop: 6,
                    }}
                >
                    <div style={{ width: 2, height: 8, backgroundColor: "#7C3AED", borderRadius: 2 }} />
                </motion.div>
                <span
                    style={{
                        color: "#A0A0A8",
                        fontSize: "0.65rem",
                        fontFamily: "var(--font-geist-mono), monospace",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                    }}
                >
                    Scroll
                </span>
            </motion.div>

            {/* Stats — bottom right */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                style={{
                    position: "absolute",
                    bottom: 40,
                    right: "5vw",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: 16,
                    zIndex: 2,
                }}
            >
                {[
                    { num: "5+", label: "Years Experience" },
                    { num: "40+", label: "Projects Shipped" },
                ].map((s) => (
                    <div key={s.label} style={{ textAlign: "right" }}>
                        <p style={{ fontSize: "1.5rem", fontWeight: 700, color: "#F5F5F5", lineHeight: 1 }}>{s.num}</p>
                        <p style={{ fontSize: "0.65rem", color: "#A0A0A8", fontFamily: "var(--font-geist-mono), monospace", letterSpacing: "0.08em", marginTop: 4 }}>{s.label}</p>
                    </div>
                ))}
            </motion.div>

            {/* Bottom fade vignette */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 120,
                    background: "linear-gradient(to top, #0E0E10, transparent)",
                    pointerEvents: "none",
                    zIndex: 1,
                }}
            />
        </section>
    );
}
