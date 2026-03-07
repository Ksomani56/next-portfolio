"use client";

import { useRef, useState } from "react";
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import type { Metadata } from "next";
import Link from "next/link";

function InteractiveLetter({ char }: { char: string }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 200, damping: 15 });
    const springY = useSpring(y, { stiffness: 200, damping: 15 });

    const handleMove = (e: React.MouseEvent<HTMLSpanElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const strength = Math.max(0, 1 - dist / 80);
        x.set(-dx * strength * 0.4);
        y.set(-dy * strength * 0.4);
    };

    const handleLeave = () => {
        x.set(0);
        y.set(0);
    };

    if (char === " ") {
        return <span style={{ display: "inline-block", width: "0.25em" }}>&nbsp;</span>;
    }

    return (
        <motion.span
            style={{
                display: "inline-block",
                x: springX,
                y: springY,
                transition: "color 0.3s ease"
            }}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            whileHover={{ color: "#3B82F6" }} // A nice shade of blue
        >
            {char}
        </motion.span>
    );
}

function InteractiveWord({ word }: { word: string }) {
    return (
        <span style={{ display: "inline-flex", whiteSpace: "nowrap" }}>
            {word.split("").map((char, i) => (
                <InteractiveLetter key={i} char={char} />
            ))}
        </span>
    );
}

function InteractiveName({ text }: { text: string }) {
    const words = text.split(" ");
    return (
        <span style={{ display: "inline-flex", flexWrap: "wrap", gap: "0.25em" }}>
            {words.map((word, i) => (
                <InteractiveWord key={i} word={word} />
            ))}
        </span>
    );
}

/* ─── Section fade-in wrapper ─────────────────────────────────── */
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

/* ─── Custom Scroll Reveal for Portrait ───────────────────────── */
function ScrollPortrait({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();

    // Map the first 400px of scrolling to the reveal animation
    const y = useTransform(scrollY, [0, 400], [250, 0]);
    const opacity = useTransform(scrollY, [0, 300], [0, 1]);
    const scale = useTransform(scrollY, [0, 400], [0.8, 1]);

    return (
        <motion.div
            ref={ref}
            style={{
                y,
                opacity,
                scale,
                width: "100%",
                willChange: "transform, opacity, scale"
            }}
        >
            {children}
        </motion.div>
    );
}

/* ─── Stat chip ───────────────────────────────────────────────── */
function Stat({ num, label }: { num: string; label: string }) {
    return (
        <div
            style={{
                padding: "24px 28px",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12,
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(8px)",
            }}
        >
            <p
                style={{
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    background: "linear-gradient(135deg, #7C3AED, #06B6D4)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    marginBottom: 8,
                }}
            >
                {num}
            </p>
            <p
                style={{
                    color: "#A0A0A8",
                    fontSize: "0.75rem",
                    fontFamily: "var(--font-geist-mono), monospace",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                }}
            >
                {label}
            </p>
        </div>
    );
}

/* ─── Skill pill ──────────────────────────────────────────────── */
function Skill({ label }: { label: string }) {
    return (
        <motion.span
            whileHover={{ borderColor: "rgba(124,58,237,0.5)", color: "#F5F5F5" }}
            style={{
                display: "inline-block",
                padding: "7px 16px",
                borderRadius: 9999,
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#A0A0A8",
                fontSize: "0.78rem",
                fontFamily: "var(--font-geist-mono), monospace",
                letterSpacing: "0.05em",
                transition: "border-color 0.25s, color 0.25s",
                cursor: "default",
            }}
        >
            {label}
        </motion.span>
    );
}

/* ─── Philosophy Hover List ───────────────────────────────────── */
const PHILOSOPHY_ITEMS = [
    {
        title: "Craft before speed",
        body: "Good systems are built with intention. I focus on writing clear, structured code that can evolve over time. Every component, function, and interaction should serve a purpose within the system.",
    },
    {
        title: "Data should be understandable",
        body: "Software should help people make sense of complex information. I’m interested in building systems that transform raw data into insights people can actually use.",
    },
    {
        title: "Simplicity is powerful",
        body: "The best interfaces remove unnecessary complexity. My goal is to design tools that make powerful systems feel intuitive and easy to interact with.",
    },
];

function PhilosophyHoverList() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 24, paddingTop: 8 }} onMouseLeave={() => setHoveredIndex(null)}>
            {PHILOSOPHY_ITEMS.map((p, i) => {
                const isHovered = hoveredIndex === i;
                const isDimmed = hoveredIndex !== null && hoveredIndex !== i;

                return (
                    <motion.div
                        key={p.title}
                        onMouseEnter={() => setHoveredIndex(i)}
                        initial={{ opacity: 1 }}
                        animate={{ opacity: isDimmed ? 0.3 : 1 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        style={{ cursor: "default" }}
                    >
                        <motion.p
                            animate={
                                isHovered
                                    ? {
                                        backgroundPosition: "0% 50%",
                                        opacity: 1,
                                        textShadow: "0px 0px 10px rgba(124,58,237,0.4)"
                                    }
                                    : {
                                        backgroundPosition: "100% 50%",
                                        opacity: 1,
                                        textShadow: "0px 0px 0px rgba(124,58,237,0)"
                                    }
                            }
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            style={{
                                color: "#F5F5F5",
                                fontWeight: 600,
                                fontSize: "0.95rem",
                                marginBottom: 6,
                                display: "inline-block",
                                backgroundImage: "linear-gradient(90deg, #7C3AED, #06B6D4, #F5F5F5, #F5F5F5)",
                                backgroundSize: "300% 100%",
                                backgroundPosition: "100% 50%",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            {p.title}
                        </motion.p>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.93rem",
                                lineHeight: 1.7,
                                fontWeight: 300,
                            }}
                        >
                            {p.body}
                        </p>
                    </motion.div>
                );
            })}
        </div>
    );
}

/* ─── Process Card with Radial Cursor Spotlight ───────────────── */
function ProcessCard({ title, desc, index }: { title: string; desc: string; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <Reveal delay={index * 0.12}>
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                initial={{ scale: 1, y: 0 }}
                whileHover={{ scale: 1.03, y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                style={{
                    position: "relative",
                    padding: 32,
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    overflow: "hidden",
                    cursor: "default"
                }}
            >
                {/* Spotlight effect */}
                <motion.div
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        pointerEvents: "none",
                        background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(124,58,237,0.08), transparent 40%)`
                    }}
                />

                <motion.h3
                    style={{ color: "#F5F5F5", fontSize: "1.1rem", fontWeight: 700, marginBottom: 12, position: "relative", zIndex: 1 }}
                    animate={{ opacity: isHovered ? 1 : 0.9 }}
                    transition={{ duration: 0.2 }}
                >
                    {title}
                </motion.h3>
                <p style={{ color: "#A0A0A8", fontSize: "0.95rem", lineHeight: 1.6, position: "relative", zIndex: 1 }}>{desc}</p>
            </motion.div>
        </Reveal>
    );
}

const skills = [
    "Next.js", "React", "TypeScript", "Tailwind CSS",
    "Framer Motion", "Node.js", "PostgreSQL", "Firebase",
    "Data Visualization", "Financial Systems", "System Design", "Git & GitHub",
];

const stats = [
    { num: "3+", label: "Years building" },
    { num: "5", label: "Core Financial Systems" },
    { num: "∞", label: "Curiosity for Systems" },
    { num: "Constantly", label: "Learning" },
];

const timeline = [
    {
        year: "2025",
        title: "Freelance Projects",
        place: "Independent",
        desc: "Worked independently on development and design projects while building full-stack applications and financial tools.",
    },
    {
        year: "2025",
        title: "Media Creation Head",
        place: "CSI-VIT",
        desc: "Led media and publicity campaigns for student events, producing digital content and marketing materials that increased engagement across platforms.",
    },
    {
        year: "2025",
        title: "Mission Unicorn Internship",
        place: "Internship",
        desc: "Gained industry exposure through marketing coordination and digital campaign support.",
    },
    {
        year: "2024",
        title: "Computer Engineering",
        place: "Vidyalankar Institute of Technology",
        desc: "Began formal study in computer engineering while developing skills in modern web technologies and system design.",
    },
    {
        year: "2022",
        title: "Started Programming",
        place: "Fundamentals",
        desc: "Began exploring programming, problem solving, and the fundamentals of software development.",
    },
];

export default function AboutPage() {
    return (
        <main style={{ paddingTop: 80, minHeight: "100vh" }}>

            {/* ──────────── HERO ──────────── */}
            <section
                style={{
                    position: "relative",
                    padding: "clamp(64px, 10vw, 130px) 5vw clamp(48px, 7vw, 96px)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    overflow: "hidden",
                }}
            >
                {/* Background glow */}
                <div
                    style={{
                        position: "absolute",
                        top: "-30%",
                        right: "-10%",
                        width: 600,
                        height: 600,
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
                        pointerEvents: "none",
                    }}
                />
                <div
                    style={{
                        maxWidth: 1100,
                        margin: "0 auto",
                        position: "relative",
                        display: "grid",
                        gridTemplateColumns: "1.2fr 0.8fr",
                        gap: "clamp(40px, 8vw, 80px)",
                        alignItems: "center"
                    }}
                    className="about-hero-grid"
                >
                    <div style={{ maxWidth: 640 }}>
                        <Reveal>
                            <p
                                style={{
                                    color: "#A0A0A8",
                                    fontSize: "0.68rem",
                                    fontFamily: "var(--font-geist-mono), monospace",
                                    letterSpacing: "0.16em",
                                    textTransform: "uppercase",
                                    marginBottom: 24,
                                }}
                            >
                                About
                            </p>
                            <h1
                                style={{
                                    fontSize: "clamp(2.5rem, 6vw, 6rem)",
                                    fontWeight: 900,
                                    letterSpacing: "-0.035em",
                                    lineHeight: 0.93,
                                    color: "#A0A0A8",
                                    marginBottom: 24,
                                }}
                            >
                                The person
                                <br />
                                <span style={{ color: "#F5F5F5" }}>
                                    behind the work.
                                </span>
                            </h1>
                        </Reveal>

                        <Reveal delay={0.2}>
                            <h2
                                style={{
                                    fontSize: "clamp(2rem, 5vw, 4.5rem)",
                                    fontWeight: 800,
                                    letterSpacing: "-0.03em",
                                    marginBottom: 40,
                                    color: "#F5F5F5",
                                    display: "inline-block",
                                    whiteSpace: "nowrap"
                                }}
                            >
                                <InteractiveName text="Krishna Somani" />
                            </h2>
                        </Reveal>

                        <Reveal delay={0.3}>
                            <p
                                style={{
                                    color: "#A0A0A8",
                                    fontSize: "clamp(1rem, 1.4vw, 1.2rem)",
                                    lineHeight: 1.8,
                                    maxWidth: 600,
                                    fontWeight: 300,
                                }}
                            >
                                I’m a developer focused on building systems that transform complex data into meaningful insights, exploring the intersection of <strong style={{ color: "#F5F5F5", fontWeight: 500 }}>software engineering</strong>, <strong style={{ color: "#F5F5F5", fontWeight: 500 }}>financial systems</strong>, and expressive digital design.
                                <br /><br />
                                I specialize in <strong style={{ color: "#F5F5F5", fontWeight: 500 }}>financial technology</strong> and analytical tools that combine strong engineering with thoughtful user experience.
                            </p>
                        </Reveal>
                    </div>

                    <ScrollPortrait>
                        <div
                            className="portrait-container"
                            style={{
                                position: "relative",
                                width: "100%",
                                maxWidth: "480px",
                                aspectRatio: "3/4",
                                margin: "0 auto",
                                borderRadius: 16,
                                overflow: "hidden",
                            }}
                        >
                            <img
                                src="/kvs_img.png"
                                alt="Krishna Somani"
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    objectPosition: "top"
                                }}
                            />
                        </div>
                    </ScrollPortrait>
                </div>
            </section>

            {/* ──────────── STATS ──────────── */}
            <section
                style={{
                    padding: "clamp(48px, 7vw, 96px) 5vw",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <div
                    style={{
                        maxWidth: 1100,
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                        gap: 16,
                    }}
                >
                    {stats.map((s, i) => (
                        <Reveal key={s.label} delay={i * 0.08}>
                            <Stat {...s} />
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* ──────────── SKILLS ──────────── */}
            <section
                style={{
                    padding: "clamp(64px, 8vw, 112px) 5vw",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <div style={{ maxWidth: 1100 }}>
                    <Reveal>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.68rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.16em",
                                textTransform: "uppercase",
                                marginBottom: 16,
                            }}
                        >
                            Stack & Skills
                        </p>
                        <h2
                            style={{
                                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                                fontWeight: 800,
                                letterSpacing: "-0.025em",
                                color: "#F5F5F5",
                                marginBottom: 40,
                            }}
                        >
                            Tools I think in.
                        </h2>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                            {skills.map((s) => <Skill key={s} label={s} />)}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ──────────── WHAT IM BUILDING ──────────── */}
            <section
                style={{
                    padding: "clamp(64px, 8vw, 112px) 5vw",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <div style={{ maxWidth: 1100 }}>
                    <Reveal>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.68rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.16em",
                                textTransform: "uppercase",
                                marginBottom: 16,
                            }}
                        >
                            Current Focus
                        </p>
                        <h2
                            style={{
                                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                                fontWeight: 800,
                                letterSpacing: "-0.025em",
                                color: "#F5F5F5",
                                marginBottom: 24,
                            }}
                        >
                            What I&apos;m building right now.
                        </h2>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "1rem",
                                lineHeight: 1.8,
                                maxWidth: 640,
                                fontWeight: 300,
                                marginBottom: 40,
                            }}
                        >
                            I’m currently focused on building systems that help people understand financial data more clearly, exploring this idea through two core projects.
                        </p>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, marginBottom: 40 }}>
                            <div style={{ padding: 32, borderRadius: 16, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                                <h3 style={{ color: "#F5F5F5", fontSize: "1.2rem", fontWeight: 700, marginBottom: 12 }}>Obsidian</h3>
                                <p style={{ color: "#A0A0A8", fontSize: "0.95rem", lineHeight: 1.6 }}>A system designed to analyze stock market trends and extract meaningful insights from financial data.</p>
                            </div>
                            <div style={{ padding: 32, borderRadius: 16, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                                <h3 style={{ color: "#F5F5F5", fontSize: "1.2rem", fontWeight: 700, marginBottom: 12 }}>Spendify</h3>
                                <p style={{ color: "#A0A0A8", fontSize: "0.95rem", lineHeight: 1.6 }}>A personal finance platform that allows users to track expenses and better understand their financial habits.</p>
                            </div>
                        </div>

                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.95rem",
                                fontStyle: "italic",
                            }}
                        >
                            These projects explore how software can transform complex financial information into clear, usable insight.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* ──────────── PHILOSOPHY ──────────── */}
            <section
                style={{
                    padding: "clamp(64px, 8vw, 112px) 5vw",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    background: "rgba(255,255,255,0.015)",
                }}
            >
                <div
                    style={{
                        maxWidth: 1100,
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "clamp(40px, 6vw, 96px)",
                        alignItems: "start",
                    }}
                    className="about-two-col"
                >
                    <Reveal>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.68rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.16em",
                                textTransform: "uppercase",
                                marginBottom: 16,
                            }}
                        >
                            Philosophy
                        </p>
                        <h2
                            style={{
                                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                                fontWeight: 800,
                                letterSpacing: "-0.025em",
                                color: "#F5F5F5",
                                lineHeight: 1.1,
                            }}
                        >
                            Design is how
                            <br />
                            it works.
                        </h2>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <PhilosophyHoverList />
                    </Reveal>
                </div>
            </section>

            {/* ──────────── HOW I WORK ──────────── */}
            <section
                style={{
                    padding: "clamp(64px, 8vw, 112px) 5vw",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <div style={{ maxWidth: 1100 }}>
                    <Reveal>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.68rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.16em",
                                textTransform: "uppercase",
                                marginBottom: 16,
                            }}
                        >
                            Process
                        </p>
                        <h2
                            style={{
                                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                                fontWeight: 800,
                                letterSpacing: "-0.025em",
                                color: "#F5F5F5",
                                marginBottom: 24,
                            }}
                        >
                            How I Work
                        </h2>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "1rem",
                                marginBottom: 48,
                            }}
                        >
                            When building software, I focus on three principles.
                        </p>
                    </Reveal>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
                        <ProcessCard
                            index={0}
                            title="Clarity"
                            desc="Information should be structured in a way that makes patterns immediately visible."
                        />
                        <ProcessCard
                            index={1}
                            title="Structure"
                            desc="Clean architecture allows systems to scale and evolve over time."
                        />
                        <ProcessCard
                            index={2}
                            title="Intentional Design"
                            desc="Every interaction should exist for a reason and support the user’s understanding of the system."
                        />
                    </div>
                </div>
            </section>

            {/* ──────────── TIMELINE ──────────── */}
            <section style={{ padding: "clamp(64px, 8vw, 112px) 5vw" }}>
                <div style={{ maxWidth: 1100 }}>
                    <Reveal>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.68rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.16em",
                                textTransform: "uppercase",
                                marginBottom: 16,
                            }}
                        >
                            Experience
                        </p>
                        <h2
                            style={{
                                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                                fontWeight: 800,
                                letterSpacing: "-0.025em",
                                color: "#F5F5F5",
                                marginBottom: 16,
                            }}
                        >
                            The journey so far.
                        </h2>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.95rem",
                                fontStyle: "italic",
                                marginBottom: 56,
                            }}
                        >
                            The path of a developer exploring systems, data, and meaningful software.
                        </p>
                    </Reveal>

                    <div style={{ position: "relative" }}>
                        {/* Vertical line */}
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                bottom: 0,
                                left: 0,
                                width: 1,
                                background: "linear-gradient(to bottom, #7C3AED, rgba(124,58,237,0.15))",
                            }}
                        />

                        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                            {timeline.map((item, i) => (
                                <Reveal key={`${item.year}-${i}`} delay={i * 0.1}>
                                    <div
                                        style={{
                                            paddingLeft: 40,
                                            paddingBottom: 48,
                                            position: "relative",
                                        }}
                                    >
                                        {/* Dot */}
                                        <div
                                            style={{
                                                position: "absolute",
                                                left: -4,
                                                top: 6,
                                                width: 9,
                                                height: 9,
                                                borderRadius: "50%",
                                                border: "2px solid #7C3AED",
                                                backgroundColor: "#0E0E10",
                                            }}
                                        />
                                        {/* Year */}
                                        <p
                                            style={{
                                                color: "#7C3AED",
                                                fontSize: "0.65rem",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                letterSpacing: "0.12em",
                                                textTransform: "uppercase",
                                                marginBottom: 6,
                                            }}
                                        >
                                            {item.year}
                                        </p>
                                        <p
                                            style={{
                                                color: "#F5F5F5",
                                                fontWeight: 700,
                                                fontSize: "1.1rem",
                                                letterSpacing: "-0.01em",
                                                marginBottom: 2,
                                            }}
                                        >
                                            {item.title}
                                        </p>
                                        <p
                                            style={{
                                                color: "rgba(160,160,168,0.6)",
                                                fontSize: "0.75rem",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                letterSpacing: "0.08em",
                                                marginBottom: 10,
                                            }}
                                        >
                                            {item.place}
                                        </p>
                                        <p
                                            style={{
                                                color: "#A0A0A8",
                                                fontSize: "0.93rem",
                                                lineHeight: 1.7,
                                                fontWeight: 300,
                                                maxWidth: 520,
                                            }}
                                        >
                                            {item.desc}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ──────────── CTA ──────────── */}
            <section
                style={{
                    padding: "clamp(64px, 8vw, 112px) 5vw",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    textAlign: "center",
                    background: "rgba(124,58,237,0.03)",
                }}
            >
                <Reveal>
                    <p
                        style={{
                            color: "#A0A0A8",
                            fontSize: "0.68rem",
                            fontFamily: "var(--font-geist-mono), monospace",
                            letterSpacing: "0.16em",
                            textTransform: "uppercase",
                            marginBottom: 20,
                        }}
                    >
                        Let&apos;s build something
                    </p>
                    <h2
                        style={{
                            fontSize: "clamp(2rem, 5vw, 5rem)",
                            fontWeight: 900,
                            letterSpacing: "-0.03em",
                            lineHeight: 0.95,
                            color: "#F5F5F5",
                            marginBottom: 40,
                        }}
                    >
                        Got a project in mind?
                    </h2>
                    <motion.div
                        whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(124,58,237,0.5)" }}
                        whileTap={{ scale: 0.97 }}
                        style={{ display: "inline-block" }}
                    >
                        <Link
                            href="/contact"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 10,
                                padding: "16px 36px",
                                borderRadius: 9999,
                                background: "linear-gradient(135deg, #7C3AED, #4F46E5)",
                                color: "#fff",
                                fontSize: "0.95rem",
                                fontWeight: 600,
                                textDecoration: "none",
                                letterSpacing: "0.02em",
                            }}
                        >
                            Get in touch
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>
                    </motion.div>

                    {/* Social Links */}
                    <Reveal delay={0.2}>
                        <div style={{ marginTop: 40, display: "flex", justifyContent: "center", gap: 24 }}>
                            <a
                                href="https://www.github.com/Ksomani56"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    color: "#A0A0A8",
                                    fontSize: "0.95rem",
                                    textDecoration: "none",
                                    transition: "color 0.2s",
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = "#F5F5F5"}
                                onMouseLeave={(e) => e.currentTarget.style.color = "#A0A0A8"}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                                GitHub
                            </a>
                            <a
                                href="https://www.linkedin.com/in/krishna-somani-355373332/"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    color: "#A0A0A8",
                                    fontSize: "0.95rem",
                                    textDecoration: "none",
                                    transition: "color 0.2s",
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = "#F5F5F5"}
                                onMouseLeave={(e) => e.currentTarget.style.color = "#A0A0A8"}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                                LinkedIn
                            </a>
                        </div>
                    </Reveal>
                </Reveal>
            </section>

            {/* Responsive two-column and Animations */}
            <style>{`
        @media (max-width: 900px) {
            .about-hero-grid {
                grid-template-columns: 1fr !important;
                text-align: center;
            }
            .about-hero-grid p {
                margin-left: auto;
                margin-right: auto;
            }
            .portrait-container {
                margin-top: 40px !important;
            }
        }
        @media (max-width: 680px) {
          .about-two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </main>
    );
}
