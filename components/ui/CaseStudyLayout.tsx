"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

/* ─── Types ───────────────────────────────────────────────────── */
export interface CaseStudyMeta {
    title: string;
    category: string;
    year: string;
    role: string;
    timeline: string;
    image: string;
    tags: string[];
    intro: string;
}

export interface CaseStudySection {
    id: string;
    label: string;
    heading: string;
    body: string[];
    pullQuote?: string;
}

interface Props {
    meta: CaseStudyMeta;
    sections: CaseStudySection[];
}

/* ─── Scroll progress bar ─────────────────────────────────────── */
function ScrollProgress() {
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

/* ─── Section reveal block ────────────────────────────────────── */
function ContentSection({
    section,
    index,
}: {
    section: CaseStudySection;
    index: number;
}) {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <motion.section
            ref={ref}
            id={section.id}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{
                paddingBottom: "clamp(56px, 7vw, 96px)",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                marginBottom: "clamp(56px, 7vw, 96px)",
            }}
        >
            {/* Section label + number */}
            <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 28,
                }}
            >
                <span
                    style={{
                        color: "#7C3AED",
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.65rem",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                    }}
                >
                    {String(index + 1).padStart(2, "0")} — {section.label}
                </span>
                <div
                    style={{
                        flex: 1,
                        height: 1,
                        backgroundImage:
                            "linear-gradient(to right, rgba(124,58,237,0.3), transparent)",
                    }}
                />
            </motion.div>

            {/* Heading */}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                style={{
                    fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.025em",
                    lineHeight: 1.1,
                    color: "#F5F5F5",
                    marginBottom: 32,
                }}
            >
                {section.heading}
            </motion.h2>

            {/* Body paragraphs */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 20,
                    maxWidth: 720,
                }}
            >
                {section.body.map((para, i) => (
                    <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 16 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 0.7,
                            delay: 0.2 + i * 0.07,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                            color: "#A0A0A8",
                            fontSize: "clamp(0.95rem, 1.3vw, 1.08rem)",
                            lineHeight: 1.85,
                            fontWeight: 300,
                        }}
                    >
                        {para}
                    </motion.p>
                ))}
            </div>

            {/* Pull quote */}
            {section.pullQuote && (
                <motion.blockquote
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        margin: "40px 0 0",
                        paddingLeft: 24,
                        borderLeft: "2px solid #7C3AED",
                        color: "#F5F5F5",
                        fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                        fontWeight: 500,
                        lineHeight: 1.5,
                        letterSpacing: "-0.01em",
                        fontStyle: "italic",
                        maxWidth: 640,
                    }}
                >
                    &ldquo;{section.pullQuote}&rdquo;
                </motion.blockquote>
            )}
        </motion.section>
    );
}

/* ─── Sticky sidebar ──────────────────────────────────────────── */
function Sidebar({ meta, sections }: { meta: CaseStudyMeta; sections: CaseStudySection[] }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true });

    const metaItems = [
        { label: "Role", value: meta.role },
        { label: "Timeline", value: meta.timeline },
        { label: "Category", value: meta.category },
        { label: "Year", value: meta.year },
    ];

    return (
        <motion.aside
            ref={ref}
            className="case-study-sidebar"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
                position: "sticky",
                top: 100,
                alignSelf: "flex-start",
            }}
        >
            {/* Meta items */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 28,
                    padding: "28px 0",
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    marginBottom: 40,
                }}
            >
                {metaItems.map((item) => (
                    <div key={item.label}>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.62rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                                marginBottom: 6,
                            }}
                        >
                            {item.label}
                        </p>
                        <p
                            style={{
                                color: "#F5F5F5",
                                fontSize: "0.9rem",
                                fontWeight: 500,
                                lineHeight: 1.4,
                            }}
                        >
                            {item.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Tech stack */}
            <div>
                <p
                    style={{
                        color: "#A0A0A8",
                        fontSize: "0.62rem",
                        fontFamily: "var(--font-geist-mono), monospace",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        marginBottom: 12,
                    }}
                >
                    Tech Stack
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {meta.tags.map((tag) => (
                        <span
                            key={tag}
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 8,
                                color: "#A0A0A8",
                                fontSize: "0.82rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                            }}
                        >
                            <span
                                style={{
                                    width: 4,
                                    height: 4,
                                    borderRadius: "50%",
                                    backgroundColor: "#7C3AED",
                                    flexShrink: 0,
                                }}
                            />
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Section nav */}
            <div style={{ marginTop: 48 }}>
                <p
                    style={{
                        color: "#A0A0A8",
                        fontSize: "0.62rem",
                        fontFamily: "var(--font-geist-mono), monospace",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        marginBottom: 14,
                    }}
                >
                    Contents
                </p>
                <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {sections.map((s, i) => (
                        <a
                            key={s.id}
                            href={`#${s.id}`}
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.78rem",
                                textDecoration: "none",
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                transition: "color 0.2s",
                            }}
                            onMouseEnter={(e) =>
                                ((e.currentTarget as HTMLAnchorElement).style.color = "#F5F5F5")
                            }
                            onMouseLeave={(e) =>
                                ((e.currentTarget as HTMLAnchorElement).style.color = "#A0A0A8")
                            }
                        >
                            <span
                                style={{
                                    fontFamily: "var(--font-geist-mono), monospace",
                                    fontSize: "0.6rem",
                                    color: "#7C3AED",
                                    flexShrink: 0,
                                }}
                            >
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            {s.label}
                        </a>
                    ))}
                </nav>
            </div>
        </motion.aside>
    );
}

/* ─── Hero ────────────────────────────────────────────────────── */
function HeroBlock({ meta }: { meta: CaseStudyMeta }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
    const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.45, 0.8]);

    return (
        <div ref={ref} style={{ position: "relative", height: "80vh", overflow: "hidden" }}>
            {/* Parallax image */}
            <motion.div
                style={{ y: imageY, position: "absolute", inset: "-20%", zIndex: 0 }}
            >
                <img
                    src={meta.image}
                    alt={meta.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
                />
            </motion.div>

            {/* Gradient overlay */}
            <motion.div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, #0E0E10 0%, rgba(14,14,16,0.3) 60%, transparent 100%)",
                    opacity: overlayOpacity,
                    zIndex: 1,
                }}
            />

            {/* Title overlay */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: "clamp(32px, 5vw, 80px) 5vw clamp(40px, 6vw, 80px)",
                    zIndex: 2,
                }}
            >
                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    style={{
                        color: "rgba(160,160,168,0.9)",
                        fontSize: "0.68rem",
                        fontFamily: "var(--font-geist-mono), monospace",
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        marginBottom: 16,
                    }}
                >
                    {meta.category} &nbsp;·&nbsp; {meta.year}
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        fontSize: "clamp(3rem, 8vw, 9rem)",
                        fontWeight: 900,
                        letterSpacing: "-0.04em",
                        lineHeight: 0.9,
                        color: "#F5F5F5",
                        maxWidth: "80vw",
                    }}
                >
                    {meta.title}
                </motion.h1>
            </div>
        </div>
    );
}

/* ─── Main layout ─────────────────────────────────────────────── */
export default function CaseStudyLayout({ meta, sections }: Props) {
    return (
        <>
            <ScrollProgress />
            <main style={{ paddingTop: 64, minHeight: "100vh" }}>
                {/* Hero */}
                <HeroBlock meta={meta} />

                {/* Intro paragraph — full width */}
                <div
                    style={{
                        padding: "clamp(48px, 6vw, 96px) 5vw",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                        maxWidth: 900,
                    }}
                >
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                            fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                            lineHeight: 1.75,
                            color: "#A0A0A8",
                            fontWeight: 300,
                            letterSpacing: "0.005em",
                        }}
                    >
                        {meta.intro}
                    </motion.p>
                </div>

                {/* Two-column: sidebar + content */}
                <div
                    className="case-study-grid"
                    style={{
                        padding: "clamp(48px, 6vw, 96px) 5vw clamp(80px, 10vw, 140px)",
                        alignItems: "start",
                    }}
                >
                    <Sidebar meta={meta} sections={sections} />

                    {/* Main content */}
                    <div>
                        {sections.map((section, i) => (
                            <ContentSection key={section.id} section={section} index={i} />
                        ))}
                    </div>
                </div>
            </main>

            <style>{`
                .case-study-grid {
                    display: grid;
                    grid-template-columns: 240px 1fr;
                    gap: clamp(40px, 5vw, 96px);
                }
                
                @media (max-width: 768px) {
                    .case-study-grid {
                        grid-template-columns: 1fr;
                    }
                    .case-study-sidebar {
                        position: relative !important;
                        top: 0 !important;
                        padding-bottom: 24px;
                        border-bottom: 1px solid rgba(255,255,255,0.08);
                        margin-bottom: 24px;
                    }
                    .case-study-sidebar > div:first-child {
                        border-top: none !important;
                        padding-top: 0 !important;
                    }
                }
            `}</style>
        </>
    );
}
