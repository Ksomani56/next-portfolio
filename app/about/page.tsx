"use client";

import { useRef } from "react";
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
        title: "Freelancer",
        place: "Independent",
        desc: "Worked as an independent freelancer on development and design projects. Focused on building practical solutions while gaining real-world experience.",
    },
    {
        year: "2024",
        title: "Building Financial Systems",
        place: "Obsidian & Spendify",
        desc: "Developed projects focused on financial data analysis and expense tracking, including Obsidian and Spendify.",
    },
    {
        year: "2024",
        title: "Exploring Data-Driven Applications",
        place: "Independent",
        desc: "Started experimenting with systems that analyze patterns in data and transform them into meaningful insights.",
    },
    {
        year: "2023",
        title: "Learning Full-Stack Development",
        place: "Self-Taught",
        desc: "Focused on building modern web applications using tools like React, Next.js, and JavaScript.",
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
                                I’m a developer focused on building systems that transform complex data into meaningful insights. My work explores the intersection of <strong style={{ color: "#F5F5F5", fontWeight: 500 }}>software engineering</strong>, <strong style={{ color: "#F5F5F5", fontWeight: 500 }}>financial systems</strong>, and expressive digital design — creating tools that help people understand patterns within complex information.
                                <br /><br />
                                I’m particularly interested in building analytical applications, <strong style={{ color: "#F5F5F5", fontWeight: 500 }}>financial technology</strong> tools, and data-driven systems that combine strong engineering with thoughtful user experience.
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
                            I’m currently focused on building systems that help people understand financial data more clearly. Two projects I’ve been developing explore this idea from different perspectives.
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
                        <div style={{ display: "flex", flexDirection: "column", gap: 24, paddingTop: 8 }}>
                            {[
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
                            ].map((p) => (
                                <div key={p.title}>
                                    <p
                                        style={{
                                            color: "#F5F5F5",
                                            fontWeight: 600,
                                            fontSize: "0.95rem",
                                            marginBottom: 6,
                                        }}
                                    >
                                        {p.title}
                                    </p>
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
                                </div>
                            ))}
                        </div>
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
                        <Reveal delay={0.1}>
                            <h3 style={{ color: "#F5F5F5", fontSize: "1.1rem", fontWeight: 700, marginBottom: 12 }}>Clarity</h3>
                            <p style={{ color: "#A0A0A8", fontSize: "0.95rem", lineHeight: 1.6 }}>Information should be structured in a way that makes patterns immediately visible.</p>
                        </Reveal>
                        <Reveal delay={0.2}>
                            <h3 style={{ color: "#F5F5F5", fontSize: "1.1rem", fontWeight: 700, marginBottom: 12 }}>Structure</h3>
                            <p style={{ color: "#A0A0A8", fontSize: "0.95rem", lineHeight: 1.6 }}>Clean architecture allows systems to scale and evolve over time.</p>
                        </Reveal>
                        <Reveal delay={0.3}>
                            <h3 style={{ color: "#F5F5F5", fontSize: "1.1rem", fontWeight: 700, marginBottom: 12 }}>Intentional Design</h3>
                            <p style={{ color: "#A0A0A8", fontSize: "0.95rem", lineHeight: 1.6 }}>Every interaction should exist for a reason and support the user’s understanding of the system.</p>
                        </Reveal>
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
