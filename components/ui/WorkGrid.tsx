"use client";

import { useState, useId } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    motion,
    AnimatePresence,
    useMotionValue,
    useTransform,
    useSpring,
} from "framer-motion";

/* ─── Types ───────────────────────────────────────────────────── */
export type FilterCategory = "All" | "Web Apps" | "AI Projects" | "Systems";

interface Project {
    slug: string;
    title: string;
    category: FilterCategory;
    year: string;
    description: string;
    image: string;
    tags: string[];
    featured?: boolean; // featured = full-width row
}

/* ─── Project data ────────────────────────────────────────────── */
const PROJECTS: Project[] = [
    {
        slug: "obsidian",
        title: "Obsidian",
        category: "Systems",
        year: "2024",
        description: "A system designed to analyze historical stock market data, identify trends, and extract insights into price movement patterns.",
        image: "/obs1.png",
        tags: ["Next.js", "TypeScript", "Data Analysis"],
        featured: true,
    },
    {
        slug: "lexis-ai",
        title: "Lexis AI",
        category: "AI Projects",
        year: "2024",
        description: "LLM-powered writing assistant with context-aware suggestions and RAG pipelines.",
        image: "/project-lexis.jpg",
        tags: ["LLM", "RAG", "Python", "Edge AI"],
        featured: true,
    },
    {
        slug: "pulse-analytics",
        title: "Pulse Analytics",
        category: "Web Apps",
        year: "2024",
        description: "Live analytics platform streaming millions of events per second.",
        image: "/project-pulse.jpg",
        tags: ["React", "Recharts", "Kafka"],
    },
    {
        slug: "i-finance",
        title: "I Finance",
        category: "Web Apps",
        year: "2024",
        description: "A comprehensive savings and expenditure tracking application.",
        image: "/ft1.jpg",
        tags: ["Fintech", "Fullstack", "UI/UX"],
    },
    {
        slug: "arc-design-system",
        title: "Arc Design System",
        category: "Systems",
        year: "2023",
        description: "Production-grade component library and design token system used by 3 product teams.",
        image: "/project-arc.jpg",
        tags: ["Design Tokens", "Storybook", "React"],
    },
    {
        slug: "motion-system",
        title: "Motion System",
        category: "AI Projects",
        year: "2023",
        description: "Intelligent animation system that generates context-aware micro-interactions.",
        image: "/project-motion.jpg",
        tags: ["Framer Motion", "AI", "Design Systems"],
    },
];

const FILTERS: FilterCategory[] = ["All", "Web Apps", "AI Projects", "Systems"];

/* ─── Project card ────────────────────────────────────────────── */
function ProjectCard({
    project,
    layoutId,
    isFeatured,
}: {
    project: Project;
    layoutId: string;
    isFeatured?: boolean;
}) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            layout
            layoutId={layoutId}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
                gridColumn: isFeatured ? "span 2" : "span 1",
                position: "relative",
                borderRadius: 4,
                overflow: "hidden",
                cursor: "pointer",
                aspectRatio: isFeatured ? "16 / 7" : "4 / 3",
            }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
        >
            <Link href={`/case-studies/${project.slug}`} style={{ display: "block", height: "100%" }}>
                {/* Image */}
                <motion.div
                    animate={{ scale: hovered ? 1.06 : 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    style={{ position: "absolute", inset: 0 }}
                >
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes={isFeatured ? "100vw" : "50vw"}
                        style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                </motion.div>

                {/* Always-visible bottom gradient + title */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(to top, rgba(14,14,16,0.92) 0%, rgba(14,14,16,0.3) 40%, transparent 70%)",
                        zIndex: 1,
                    }}
                />

                {/* Hover overlay */}
                <motion.div
                    animate={{ opacity: hovered ? 1 : 0 }}
                    transition={{ duration: 0.35 }}
                    style={{
                        position: "absolute",
                        inset: 0,
                        backgroundColor: "rgba(14,14,16,0.35)",
                        zIndex: 2,
                    }}
                />

                {/* Bottom bar: always shown */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: isFeatured ? "28px 32px" : "20px 24px",
                        zIndex: 3,
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        gap: 12,
                    }}
                >
                    <div>
                        {/* Category */}
                        <p
                            style={{
                                color: "rgba(160,160,168,0.85)",
                                fontSize: "0.62rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                marginBottom: 6,
                            }}
                        >
                            {project.category}
                        </p>

                        {/* Title */}
                        <h3
                            style={{
                                color: "#F5F5F5",
                                fontWeight: 700,
                                fontSize: isFeatured ? "clamp(1.4rem, 2.5vw, 2.2rem)" : "clamp(1rem, 1.8vw, 1.5rem)",
                                letterSpacing: "-0.02em",
                                lineHeight: 1.15,
                            }}
                        >
                            {project.title}
                        </h3>
                    </div>

                    {/* Tags + year */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, flexShrink: 0 }}>
                        <span
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.62rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                            }}
                        >
                            {project.year}
                        </span>
                    </div>
                </div>

                {/* Hover: description + CTA */}
                <motion.div
                    animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        textAlign: "center",
                        zIndex: 4,
                        width: "75%",
                        pointerEvents: "none",
                    }}
                >
                    <p
                        style={{
                            color: "rgba(245,245,245,0.8)",
                            fontSize: "0.88rem",
                            lineHeight: 1.6,
                            marginBottom: 14,
                            fontWeight: 300,
                        }}
                    >
                        {project.description}
                    </p>
                    <span
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            color: "#F5F5F5",
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "0.72rem",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            borderBottom: "1px solid rgba(124,58,237,0.6)",
                            paddingBottom: 2,
                        }}
                    >
                        View Case Study
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M1.5 6h9M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                </motion.div>
            </Link>
        </motion.div>
    );
}

/* ─── Filter tab ──────────────────────────────────────────────── */
function FilterTab({
    label,
    active,
    onClick,
    indicatorId,
}: {
    label: FilterCategory;
    active: boolean;
    onClick: () => void;
    indicatorId: string;
}) {
    return (
        <button
            onClick={onClick}
            style={{
                position: "relative",
                padding: "8px 20px",
                borderRadius: 9999,
                border: "none",
                background: "none",
                cursor: "pointer",
                color: active ? "#F5F5F5" : "#A0A0A8",
                fontSize: "0.82rem",
                fontWeight: active ? 600 : 400,
                fontFamily: "inherit",
                letterSpacing: "0.01em",
                transition: "color 0.25s",
                zIndex: 1,
            }}
        >
            {active && (
                <motion.div
                    layoutId={indicatorId}
                    style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 9999,
                        backgroundColor: "rgba(124,58,237,0.18)",
                        border: "1px solid rgba(124,58,237,0.35)",
                        zIndex: -1,
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
            )}
            {label}
        </button>
    );
}

/* ─── Main WorkGrid ───────────────────────────────────────────── */
export default function WorkGrid() {
    const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
    const indicatorId = useId();

    const filtered =
        activeFilter === "All"
            ? PROJECTS
            : PROJECTS.filter((p) => p.category === activeFilter);

    // Determine featured: first two projects when unfiltered, first one when filtered
    const getFeatured = (p: Project, i: number, all: Project[]) => {
        if (activeFilter === "All") return i < 2;
        return i === 0;
    };

    return (
        <div>
            {/* ── Filter bar ──────────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 }}
                style={{
                    display: "flex",
                    gap: 4,
                    padding: "4px",
                    backgroundColor: "rgba(255,255,255,0.04)",
                    borderRadius: 9999,
                    border: "1px solid rgba(255,255,255,0.07)",
                    width: "fit-content",
                    marginBottom: "clamp(40px, 5vw, 72px)",
                }}
            >
                {FILTERS.map((f) => (
                    <FilterTab
                        key={f}
                        label={f}
                        active={activeFilter === f}
                        onClick={() => setActiveFilter(f)}
                        indicatorId={indicatorId}
                    />
                ))}
            </motion.div>

            {/* ── Project grid ────────────────────────────────── */}
            <motion.div
                layout
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "clamp(12px, 1.5vw, 20px)",
                }}
            >
                <AnimatePresence mode="popLayout">
                    {filtered.map((project, i) => (
                        <ProjectCard
                            key={project.slug}
                            project={project}
                            layoutId={`card-${project.slug}`}
                            isFeatured={getFeatured(project, i, filtered)}
                        />
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Empty state */}
            <AnimatePresence>
                {filtered.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            textAlign: "center",
                            padding: "120px 0",
                            color: "#A0A0A8",
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "0.85rem",
                            letterSpacing: "0.08em",
                        }}
                    >
                        No projects in this category yet.
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
