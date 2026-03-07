"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

/* ─── Project Data ────────────────────────────────────────────── */
interface Project {
    id: string;
    number: string;
    title: string;
    category: string;
    description: string;
    tags: string[];
    image: string;
    href: string;
}

const PROJECTS: Project[] = [
    {
        id: "obsidian",
        number: "01",
        title: "Obsidian",
        category: "Financial Analysis System",
        description:
            "A system designed to analyze historical stock market data, identify trends, and extract insights from price movement patterns.",
        tags: ["Next.js", "TypeScript", "Data Analysis", "Visualization"],
        image: "/obs1.png",
        href: "/case-studies/obsidian",
    },
    {
        id: "spendify",
        number: "02",
        title: "Spendify",
        category: "Personal Finance Platform",
        description:
            "A full-stack personal finance platform designed to help users track expenses and visualize spending behavior using real-time data.",
        tags: ["Next.js", "Firebase", "Finance", "Data Visualization"],
        image: "/ft1.jpg",
        href: "/case-studies/i-finance",
    },
    {
        id: "motion-system",
        number: "03",
        title: "Motion System",
        category: "Interactive Motion Design",
        description:
            "A motion design system developed for the portfolio to create cinematic interactions, scroll animations, and cursor-driven effects that enhance user engagement.",
        tags: ["Framer Motion", "Next.js", "Interaction Design", "UI Animation"],
        image: "/project-motion.jpg",
        href: "/case-studies/motion-system",
    },
];

/* ─── Chapter Block ───────────────────────────────────────────── */
function ChapterBlock({ project, index }: { project: Project; index: number }) {
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll through the entire tall chapter container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Subtle continuous zoom on the background image as we scroll past it
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

    // Parallax the background image down slightly
    const yTransform = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

    // Fade the dark overlay from medium to dark as you scroll down towards description
    const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.75, 0.85]);

    return (
        <div
            ref={containerRef}
            style={{
                position: "relative",
                // Total height gives enough scroll depth for Title -> Spacer -> Description
                height: "250vh",
                width: "100%",
            }}
            className="chapter-container"
        >
            {/* 1. Sticky Huge Background Image */}
            <div
                style={{
                    position: "sticky",
                    top: 0,
                    height: "100vh",
                    width: "100%",
                    overflow: "hidden",
                    zIndex: 0,
                }}
            >
                <motion.div
                    style={{
                        position: "absolute",
                        inset: "-10%", // Oversize to allow parallax y movement
                        width: "120%",
                        height: "120%",
                        scale,
                        y: yTransform,
                    }}
                >
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="100vw"
                        style={{
                            objectFit: "cover",
                            objectPosition: "center",
                        }}
                        priority={index === 0}
                    />
                </motion.div>

                {/* Dynamic Dark Gradient Overlay */}
                <motion.div
                    style={{
                        position: "absolute",
                        inset: 0,
                        backgroundColor: "#050505",
                        opacity: overlayOpacity,
                    }}
                />

                {/* Huge Faint Background Number - Centered in Viewport */}
                <div
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        fontSize: "clamp(12rem, 30vw, 24rem)",
                        fontWeight: 900,
                        lineHeight: 1,
                        fontFamily: "var(--font-geist-mono), monospace",
                        color: "rgba(255,255,255,0.04)",
                        pointerEvents: "none",
                        userSelect: "none",
                        textAlign: "center",
                        width: "100%",
                    }}
                >
                    {project.number}
                </div>
            </div>

            {/* 2. Scrolling Story Content */}
            <div
                style={{
                    position: "relative",
                    zIndex: 1,
                    // Pull up so the first slide starts exactly at the top of the background
                    marginTop: "-100vh",
                    width: "100%",
                }}
            >
                {/* SLIDE 1: Title & Hero */}
                <div
                    style={{
                        height: "100vh", // takes up a full screen height
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "0 5vw",
                        textAlign: "center",
                    }}
                >
                    <motion.div
                        initial={index === 0 ? false : { opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontSize: "1.1rem",
                            fontFamily: "var(--font-geist-mono), monospace",
                            color: "rgba(255,255,255,0.5)",
                            marginBottom: 24,
                            textTransform: "uppercase",
                            letterSpacing: "0.1em",
                        }}
                    >
                        Chapter {project.number}
                    </motion.div>

                    <motion.h2
                        initial={index === 0 ? false : { opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index === 0 ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontSize: "clamp(3.5rem, 8vw, 7rem)",
                            fontWeight: 800,
                            letterSpacing: "-0.04em",
                            lineHeight: 1.05,
                            color: "#F5F5F5",
                            marginBottom: 24,
                        }}
                    >
                        {project.title}
                    </motion.h2>

                    <motion.p
                        initial={index === 0 ? false : { opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index === 0 ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            color: "#7C3AED",
                            fontSize: "1rem",
                            fontFamily: "var(--font-geist-mono), monospace",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                        }}
                    >
                        {project.category}
                    </motion.p>
                </div>

                {/* SPACER for "Scroll ↓" pacing (blank space so the user watches the parallax image) */}
                <div style={{ height: "50vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            width: 1,
                            height: 60,
                            background: "linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.4), rgba(255,255,255,0))",
                        }}
                    />
                </div>

                {/* SLIDE 2: Description & Details */}
                <div
                    style={{
                        height: "100vh", // another full screen block
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "0 5vw",
                        textAlign: "center",
                        maxWidth: 800,
                        margin: "0 auto",
                    }}
                >
                    <motion.p
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-5%" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            color: "#E0E0E0",
                            fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
                            lineHeight: 1.5,
                            fontWeight: 300,
                            marginBottom: 48,
                        }}
                    >
                        {project.description}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-5%" }}
                        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "center",
                            gap: 12,
                            marginBottom: 64,
                        }}
                    >
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                style={{
                                    padding: "8px 18px",
                                    borderRadius: 9999,
                                    border: "1px solid rgba(255,255,255,0.15)",
                                    backgroundColor: "rgba(255,255,255,0.03)",
                                    backdropFilter: "blur(10px)",
                                    color: "#A0A0A8",
                                    fontSize: "0.8rem",
                                    fontFamily: "var(--font-geist-mono), monospace",
                                    letterSpacing: "0.05em",
                                }}
                            >
                                {tag}
                            </span>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-5%" }}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Link
                            href={project.href}
                            className="story-cta"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 12,
                                color: "#F5F5F5",
                                fontSize: "1rem",
                                fontWeight: 500,
                                letterSpacing: "0.03em",
                                textTransform: "uppercase",
                                textDecoration: "none",
                                paddingBottom: 6,
                                borderBottom: "1px solid rgba(255,255,255,0.2)",
                                transition: "all 0.3s ease",
                            }}
                        >
                            View Case Study
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 16 16"
                                fill="none"
                                style={{ transform: "translateX(0)", transition: "transform 0.3s ease" }}
                            >
                                <path
                                    d="M3 8h10M9 4l4 4-4 4"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

/* ─── Story Layout ────────────────────────────────────────────── */
export default function CinematicWorkGrid() {
    return (
        <div style={{ position: "relative" }}>
            {PROJECTS.map((project, index) => (
                <ChapterBlock key={project.id} project={project} index={index} />
            ))}

            {/* Hover Effects for Desktop */}
            <style>{`
                .chapter-container .story-cta:hover {
                    color: #7C3AED !important;
                    border-bottom-color: rgba(124, 58, 237, 0.6) !important;
                }
                .chapter-container .story-cta:hover svg {
                    transform: translateX(6px) !important;
                }
            `}</style>
        </div>
    );
}
