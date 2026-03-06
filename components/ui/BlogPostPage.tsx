"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

/* ─── Scroll progress bar ─────────────────────────────────────── */
function ReadingProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <motion.div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: "linear-gradient(90deg, #7C3AED, #4F46E5, #06B6D4)",
                scaleX,
                transformOrigin: "left",
                zIndex: 200,
            }}
        />
    );
}

/* ─── Fade-in wrapper for article body ───────────────────────── */
function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

/* ─── Props ───────────────────────────────────────────────────── */
interface Props {
    title: string;
    date: string;
    readTime?: string;
    tags?: string[];
    children: React.ReactNode;
}

/* ─── Main component ──────────────────────────────────────────── */
export default function BlogPostPage({ title, date, readTime, tags, children }: Props) {
    const formattedDate = new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    return (
        <>
            <ReadingProgress />
            <main
                style={{
                    paddingTop: 80,
                    minHeight: "100vh",
                }}
            >
                {/* Hero header */}
                <header
                    style={{
                        padding: "clamp(56px, 8vw, 120px) 5vw clamp(40px, 5vw, 72px)",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                        maxWidth: 800,
                    }}
                >
                    {/* Meta row */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 16,
                            marginBottom: 28,
                            flexWrap: "wrap",
                        }}
                    >
                        <span
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.68rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                            }}
                        >
                            {formattedDate}
                        </span>
                        {readTime && (
                            <>
                                <span style={{ color: "rgba(160,160,168,0.3)", fontSize: "0.8rem" }}>·</span>
                                <span
                                    style={{
                                        color: "#A0A0A8",
                                        fontSize: "0.68rem",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        letterSpacing: "0.12em",
                                    }}
                                >
                                    {readTime}
                                </span>
                            </>
                        )}
                    </motion.div>

                    {/* Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                            fontSize: "clamp(2rem, 5vw, 4.5rem)",
                            fontWeight: 800,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.05,
                            color: "#F5F5F5",
                            marginBottom: 28,
                        }}
                    >
                        {title}
                    </motion.h1>

                    {/* Tags */}
                    {tags && tags.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
                        >
                            {tags.map((tag) => (
                                <span
                                    key={tag}
                                    style={{
                                        padding: "4px 12px",
                                        borderRadius: 9999,
                                        border: "1px solid rgba(255,255,255,0.08)",
                                        color: "#A0A0A8",
                                        fontSize: "0.68rem",
                                        fontFamily: "var(--font-geist-mono), monospace",
                                        letterSpacing: "0.07em",
                                    }}
                                >
                                    {tag}
                                </span>
                            ))}
                        </motion.div>
                    )}
                </header>

                {/* Article body */}
                <FadeIn delay={0.2}>
                    <article
                        className="blog-prose"
                        style={{
                            padding: "clamp(48px, 6vw, 96px) 5vw clamp(80px, 10vw, 140px)",
                            maxWidth: 760,
                        }}
                    >
                        {children}
                    </article>
                </FadeIn>
            </main>
        </>
    );
}
