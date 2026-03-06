"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ─── Service data ────────────────────────────────────────────── */
const services = [
    {
        num: "01",
        title: "Product Design\n& Development",
        description:
            "From blank canvas to shipped product. I design and engineer digital experiences that are fast, purposeful, and built to scale — uniting design thinking with production-grade engineering.",
        tags: ["Next.js", "React", "Figma", "TypeScript", "Motion"],
    },
    {
        num: "02",
        title: "AI Systems\n& Automation",
        description:
            "Embedding intelligence where it counts. I architect AI-powered workflows, LLM integrations, and automation pipelines that free teams to focus on what only humans can do.",
        tags: ["LLM APIs", "Pipelines", "RAG", "Python", "Edge AI"],
    },
    {
        num: "03",
        title: "Performance\nEngineering",
        description:
            "Speed is a feature. I audit, refactor, and architect for Core Web Vitals, rendering efficiency, and bundle performance — making products feel instant and effortless at any scale.",
        tags: ["Web Vitals", "Profiling", "Edge", "Caching", "Turbopack"],
    },
];

/* ─── Single service row ──────────────────────────────────────── */
function ServiceRow({
    service,
    index,
    isLast,
}: {
    service: (typeof services)[0];
    index: number;
    isLast: boolean;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    const titleLines = service.title.split("\n");

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.01 }} // parent fade; children handle timing
            style={{
                position: "relative",
                borderBottom: isLast ? "none" : "1px solid rgba(255,255,255,0.06)",
                padding: "clamp(48px, 7vw, 96px) 0",
                display: "grid",
                gridTemplateColumns: "1fr 2fr",
                gap: "clamp(32px, 4vw, 80px)",
                alignItems: "flex-start",
            }}
            className="service-row"
        >
            {/* ── Oversized faded background number ──────────────── */}
            <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                    duration: 1.0,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                }}
                aria-hidden
                style={{
                    position: "absolute",
                    top: "-0.15em",
                    left: "-0.05em",
                    fontSize: "clamp(6rem, 16vw, 18rem)",
                    fontWeight: 900,
                    letterSpacing: "-0.05em",
                    color: "rgba(255,255,255,0.028)",
                    lineHeight: 1,
                    userSelect: "none",
                    pointerEvents: "none",
                    fontVariantNumeric: "tabular-nums",
                    zIndex: 0,
                }}
            >
                {service.num}
            </motion.span>

            {/* ── Left: small number label + connector ───────────── */}
            <div style={{ position: "relative", zIndex: 1, paddingTop: 8 }}>
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                        duration: 0.55,
                        delay: index * 0.1 + 0.1,
                        ease: "easeOut",
                    }}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                    }}
                >
                    <span
                        style={{
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "0.7rem",
                            color: "#7C3AED",
                            letterSpacing: "0.12em",
                        }}
                    >
                        {service.num}
                    </span>
                    <span
                        style={{
                            height: 1,
                            width: 32,
                            backgroundColor: "rgba(124,58,237,0.35)",
                            display: "block",
                        }}
                    />
                </motion.div>
            </div>

            {/* ── Right: heading + description + tags ────────────── */}
            <div style={{ position: "relative", zIndex: 1 }}>
                {/* Heading with hover underline animation */}
                <motion.h3
                    initial={{ opacity: 0, y: 28 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                        duration: 0.8,
                        delay: index * 0.1 + 0.18,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                        fontSize: "clamp(1.8rem, 3.5vw, 3.2rem)",
                        fontWeight: 800,
                        lineHeight: 1.08,
                        letterSpacing: "-0.025em",
                        color: "#F5F5F5",
                        marginBottom: 24,
                        cursor: "default",
                    }}
                    className="service-title"
                >
                    {titleLines.map((line, i) => (
                        <span
                            key={i}
                            style={{
                                display: "block",
                                position: "relative",
                                width: "fit-content",
                            }}
                            className="service-title-line"
                        >
                            {line}
                        </span>
                    ))}
                </motion.h3>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                        duration: 0.7,
                        delay: index * 0.1 + 0.3,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                        color: "#A0A0A8",
                        fontSize: "1rem",
                        lineHeight: 1.8,
                        maxWidth: 560,
                        marginBottom: 28,
                        fontWeight: 300,
                    }}
                >
                    {service.description}
                </motion.p>

                {/* Tags */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                        duration: 0.55,
                        delay: index * 0.1 + 0.42,
                        ease: "easeOut",
                    }}
                    style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
                >
                    {service.tags.map((tag) => (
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
                                backgroundColor: "rgba(255,255,255,0.025)",
                            }}
                        >
                            {tag}
                        </span>
                    ))}
                </motion.div>
            </div>

            {/* Hover underline style */}
            <style>{`
        .service-row:hover .service-title {
          color: #F5F5F5;
        }
        .service-title-line::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          height: 2px;
          width: 0%;
          background: linear-gradient(90deg, #7C3AED, #06B6D4);
          border-radius: 2px;
          transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .service-row:hover .service-title-line::after {
          width: 100%;
        }
      `}</style>
        </motion.div>
    );
}

/* ─── Section wrapper ─────────────────────────────────────────── */
export default function ServicesSection() {
    const headingRef = useRef<HTMLDivElement>(null);
    const headingInView = useInView(headingRef, { once: true, margin: "-60px" });

    return (
        <section
            style={{
                padding: "80px 5vw 100px",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Section header */}
            <div
                ref={headingRef}
                style={{
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 24,
                    marginBottom: "clamp(48px, 7vw, 96px)",
                }}
            >
                <div>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={headingInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5 }}
                        style={{
                            color: "#A0A0A8",
                            fontSize: "0.7rem",
                            fontFamily: "var(--font-geist-mono), monospace",
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            marginBottom: 14,
                        }}
                    >
                        What I do
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 22 }}
                        animate={headingInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                            fontSize: "clamp(2rem, 4vw, 3.5rem)",
                            fontWeight: 800,
                            letterSpacing: "-0.025em",
                            lineHeight: 1.1,
                            color: "#F5F5F5",
                        }}
                    >
                        Services built for{" "}
                        <span
                            style={{
                                background: "linear-gradient(135deg, #7C3AED, #4F46E5, #06B6D4)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            impact.
                        </span>
                    </motion.h2>
                </div>

                <motion.a
                    href="/services"
                    initial={{ opacity: 0 }}
                    animate={headingInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    whileHover={{ x: 4 }}
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        color: "#A0A0A8",
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.75rem",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        textDecoration: "none",
                    }}
                >
                    All Services
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </motion.a>
            </div>

            {/* Service rows */}
            {services.map((service, i) => (
                <ServiceRow
                    key={service.num}
                    service={service}
                    index={i}
                    isLast={i === services.length - 1}
                />
            ))}
        </section>
    );
}
