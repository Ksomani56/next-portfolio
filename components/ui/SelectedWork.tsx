"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";

/* ─── Project data ────────────────────────────────────────────── */
export interface Project {
    index: number;
    title: string;
    category: string;
    year: string;
    description: string;
    tags: string[];
    image: string;
    href: string;
    flip?: boolean; // alternate layout direction
}

const projects: Project[] = [
    {
        index: 1,
        title: "Obsidian",
        category: "Financial Data Analysis",
        year: "2024",
        description:
            "A system designed to analyze historical stock market data, identify trends, and extract insights into price movement patterns.",
        tags: ["Next.js", "TypeScript", "Data Analysis", "Visualization"],
        image: "/obs1.png",
        href: "/case-studies/obsidian",
        flip: false,
    },
    {
        index: 2,
        title: "I Finance",
        category: "Fintech App",
        year: "2024",
        description:
            "A seamless savings and expenditure app where I worked as lead designer, service integrator, and fullstack developer.",
        tags: ["Fintech", "UI/UX", "Fullstack", "Integration"],
        image: "/ft1.jpg",
        href: "/case-studies/i-finance",
        flip: true,
    },
    {
        index: 3,
        title: "Motion System",
        category: "Design Engineering",
        year: "2023",
        description:
            "A production-grade animation system giving product teams a shared language for motion — principles, tokens, and components.",
        tags: ["Framer Motion", "Design Tokens", "React", "Storybook"],
        image: "/project-motion.jpg",
        href: "/case-studies/motion-system",
        flip: false,
    },
];

/* ─── Single project block ────────────────────────────────────── */
function ProjectBlock({ project }: { project: Project }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    // Scroll parallax: image moves upward slightly
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });
    const imageY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

    // Mouse-move parallax
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        mouseX.set(((e.clientX - cx) / rect.width) * 14);
        mouseY.set(((e.clientY - cy) / rect.height) * 14);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    const isFlipped = project.flip;

    return (
        <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 0,
                minHeight: "70vh",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                direction: isFlipped ? "rtl" : "ltr",
            }}
        >
            {/* ── Image side ─────────────────────────────────────── */}
            <motion.div
                style={{
                    position: "relative",
                    overflow: "hidden",
                    direction: "ltr",
                    cursor: "pointer",
                    x: springX,
                    y: springY,
                }}
                className="project-image-wrap"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                {/* Parallax image */}
                <motion.div
                    style={{ y: imageY, position: "absolute", inset: "-10%", zIndex: 0 }}
                >
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="50vw"
                        style={{ objectFit: "cover", objectPosition: "center" }}
                        className="project-img"
                    />
                </motion.div>

                {/* Dark overlay on hover */}
                <div className="project-overlay" />

                {/* Index number watermark */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 24,
                        left: isFlipped ? "auto" : 28,
                        right: isFlipped ? 28 : "auto",
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "clamp(4rem, 8vw, 7rem)",
                        fontWeight: 900,
                        color: "rgba(255,255,255,0.07)",
                        lineHeight: 1,
                        userSelect: "none",
                        zIndex: 2,
                    }}
                >
                    {String(project.index).padStart(2, "0")}
                </div>
            </motion.div>

            {/* ── Text side ──────────────────────────────────────── */}
            <div
                style={{
                    direction: "ltr",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "clamp(40px, 6vw, 96px)",
                    backgroundColor: "rgba(255,255,255,0.015)",
                }}
            >
                {/* Category + year */}
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        color: "#A0A0A8",
                        fontSize: "0.7rem",
                        fontFamily: "var(--font-geist-mono), monospace",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        marginBottom: 20,
                    }}
                >
                    {project.category} &nbsp;·&nbsp; {project.year}
                </motion.p>

                {/* Title — large, overlapping feel */}
                <motion.h2
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        fontSize: "clamp(2rem, 4vw, 4rem)",
                        fontWeight: 800,
                        lineHeight: 1.05,
                        letterSpacing: "-0.025em",
                        color: "#F5F5F5",
                        marginBottom: 24,
                    }}
                >
                    {project.title}
                </motion.h2>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        color: "#A0A0A8",
                        fontSize: "1rem",
                        lineHeight: 1.75,
                        maxWidth: 420,
                        marginBottom: 36,
                        fontWeight: 300,
                    }}
                >
                    {project.description}
                </motion.p>

                {/* Tags */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 40 }}
                >
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            style={{
                                padding: "5px 12px",
                                borderRadius: 9999,
                                border: "1px solid rgba(255,255,255,0.1)",
                                color: "#A0A0A8",
                                fontSize: "0.7rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.06em",
                            }}
                        >
                            {tag}
                        </span>
                    ))}
                </motion.div>

                {/* CTA link */}
                <motion.a
                    href={project.href}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    whileHover={{ x: 6 }}
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        color: "#7C3AED",
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.8rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        textDecoration: "none",
                        transition: "color 0.2s",
                    }}
                >
                    View Case Study
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </motion.a>
            </div>

            <style>{`
        .project-image-wrap:hover .project-img {
          transform: scale(1.07);
          transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .project-img {
          transform: scale(1);
          transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .project-overlay {
          position: absolute;
          inset: 0;
          background: rgba(14, 14, 16, 0.0);
          transition: background 0.5s ease;
          z-index: 1;
        }
        .project-image-wrap:hover .project-overlay {
          background: rgba(14, 14, 16, 0.45);
        }
      `}</style>
        </motion.div>
    );
}

/* ─── Section wrapper ─────────────────────────────────────────── */
export default function SelectedWork() {
    const headingRef = useRef<HTMLDivElement>(null);
    const headingInView = useInView(headingRef, { once: true, margin: "-80px" });

    return (
        <section style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            {/* Section header */}
            <div
                ref={headingRef}
                style={{
                    padding: "80px 5vw 64px",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 24,
                }}
            >
                <div>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={headingInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        style={{
                            color: "#A0A0A8",
                            fontSize: "0.7rem",
                            fontFamily: "var(--font-geist-mono), monospace",
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            marginBottom: 12,
                        }}
                    >
                        Selected Work
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={headingInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                            fontSize: "clamp(2rem, 4vw, 3.5rem)",
                            fontWeight: 800,
                            letterSpacing: "-0.025em",
                            lineHeight: 1.1,
                            color: "#F5F5F5",
                        }}
                    >
                        Projects that define{" "}
                        <span
                            style={{
                                background: "linear-gradient(135deg, #7C3AED, #4F46E5, #06B6D4)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            the craft.
                        </span>
                    </motion.h2>
                </div>

                <motion.a
                    href="/work"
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
                    All Projects
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </motion.a>
            </div>

            {/* Project blocks */}
            {projects.map((project) => (
                <ProjectBlock key={project.title} project={project} />
            ))}
        </section>
    );
}
