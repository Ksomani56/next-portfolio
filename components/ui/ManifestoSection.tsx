"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const principles = [
    "Every system should scale.",
    "Every interaction should feel alive.",
    "Every detail should matter.",
];

export default function ManifestoSection() {
    const statementRef = useRef<HTMLDivElement>(null);
    const principlesRef = useRef<HTMLDivElement>(null);

    const statementInView = useInView(statementRef, { once: true, margin: "-100px" });
    const principlesInView = useInView(principlesRef, { once: true, margin: "-80px" });

    return (
        <section
            style={{
                padding: "clamp(80px, 14vw, 180px) 5vw",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                position: "relative",
                overflow: "hidden",
                textAlign: "center",
            }}
        >
            {/* Subtle radial glow behind statement */}
            <div
                aria-hidden
                style={{
                    position: "absolute",
                    top: "30%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "60vw",
                    height: "60vw",
                    maxWidth: 800,
                    maxHeight: 800,
                    borderRadius: "9999px",
                    background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)",
                    pointerEvents: "none",
                    zIndex: 0,
                }}
            />

            {/* ── Large centered statement ─────────────────────── */}
            <div ref={statementRef} style={{ position: "relative", zIndex: 1 }}>
                {/* Label */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={statementInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    style={{
                        color: "#A0A0A8",
                        fontSize: "0.68rem",
                        fontFamily: "var(--font-geist-mono), monospace",
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        marginBottom: "clamp(28px, 4vw, 52px)",
                    }}
                >
                    Manifesto
                </motion.p>

                {/* Main statement — word by word reveal */}
                <motion.h2
                    initial={{ opacity: 0 }}
                    animate={statementInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.01, delay: 0.05 }}
                    style={{
                        fontSize: "clamp(2.2rem, 5.5vw, 6rem)",
                        fontWeight: 800,
                        lineHeight: 1.1,
                        letterSpacing: "-0.03em",
                        color: "#F5F5F5",
                        maxWidth: 960,
                        margin: "0 auto",
                        marginBottom: "clamp(64px, 10vw, 140px)",
                    }}
                >
                    {"I build digital experiences that feel intentional."
                        .split(" ")
                        .map((word, i, arr) => (
                            <span key={i} style={{ overflow: "hidden", display: "inline-block", marginRight: "0.25em" }}>
                                <motion.span
                                    style={{ display: "inline-block" }}
                                    initial={{ y: "110%", opacity: 0 }}
                                    animate={statementInView ? { y: "0%", opacity: 1 } : {}}
                                    transition={{
                                        duration: 0.9,
                                        delay: 0.15 + i * 0.06,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    {/* Last word gets gradient treatment */}
                                    {i === arr.length - 1 ? (
                                        <span
                                            style={{
                                                background: "linear-gradient(135deg, #7C3AED, #4F46E5, #06B6D4)",
                                                WebkitBackgroundClip: "text",
                                                WebkitTextFillColor: "transparent",
                                                backgroundClip: "text",
                                            }}
                                        >
                                            {word}
                                        </span>
                                    ) : (
                                        word
                                    )}
                                </motion.span>
                            </span>
                        ))}
                </motion.h2>
            </div>

            {/* Thin divider */}
            <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={statementInView ? { scaleX: 1, opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{
                    width: 48,
                    height: 1,
                    background: "rgba(124,58,237,0.4)",
                    margin: "0 auto",
                    marginBottom: "clamp(64px, 10vw, 120px)",
                    transformOrigin: "center",
                    position: "relative",
                    zIndex: 1,
                }}
            />

            {/* ── Stacked bold principles ──────────────────────── */}
            <div
                ref={principlesRef}
                style={{
                    position: "relative",
                    zIndex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "clamp(20px, 3vw, 36px)",
                }}
            >
                {principles.map((line, i) => (
                    <motion.div
                        key={line}
                        initial={{ opacity: 0, y: 30 }}
                        animate={principlesInView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 0.8,
                            delay: i * 0.15,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ position: "relative" }}
                    >
                        {/* Faint leading dash */}
                        <span
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "clamp(14px, 2vw, 28px)",
                            }}
                        >
                            <span
                                style={{
                                    width: "clamp(20px, 3vw, 40px)",
                                    height: 1,
                                    backgroundColor: "rgba(124,58,237,0.35)",
                                    display: "inline-block",
                                    flexShrink: 0,
                                }}
                            />
                            <span
                                style={{
                                    fontSize: "clamp(1.4rem, 3vw, 2.8rem)",
                                    fontWeight: 700,
                                    letterSpacing: "-0.02em",
                                    color: i === 0 ? "#F5F5F5" : `rgba(245,245,245,${0.85 - i * 0.12})`,
                                    lineHeight: 1.2,
                                    transition: "color 0.3s",
                                }}
                            >
                                {line}
                            </span>
                            <span
                                style={{
                                    width: "clamp(20px, 3vw, 40px)",
                                    height: 1,
                                    backgroundColor: "rgba(124,58,237,0.35)",
                                    display: "inline-block",
                                    flexShrink: 0,
                                }}
                            />
                        </span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
