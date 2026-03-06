"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

const text = "MAKE IT BEAUTIFUL.";

export default function InteractiveType() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section
            ref={ref}
            style={{
                padding: "clamp(80px, 12vw, 160px) 5vw",
                overflow: "hidden",
                position: "relative",
            }}
        >
            {/* Section label */}
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                style={{
                    color: "#A0A0A8",
                    fontSize: "0.68rem",
                    fontFamily: "var(--font-geist-mono), monospace",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    marginBottom: 40,
                    textAlign: "center",
                }}
            >
                The philosophy
            </motion.p>

            {/* Interactive letter row */}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "0.02em",
                    userSelect: "none",
                }}
            >
                {text.split("").map((char, i) => (
                    <InteractiveLetter key={i} char={char} delay={i * 0.04} inView={inView} />
                ))}
            </div>

            {/* Subtle sub-text */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
                style={{
                    textAlign: "center",
                    marginTop: 32,
                    color: "rgba(160,160,168,0.4)",
                    fontSize: "0.82rem",
                    fontFamily: "var(--font-geist-mono), monospace",
                    letterSpacing: "0.08em",
                }}
            >
                — every pixel, every interaction, every detail
            </motion.p>
        </section>
    );
}

function InteractiveLetter({ char, delay, inView }: { char: string; delay: number; inView: boolean }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 200, damping: 15 });
    const springY = useSpring(y, { stiffness: 200, damping: 15 });

    // Color shifts with x position
    const color = useTransform(springX, [-15, 0, 15], ["#06B6D4", "#F5F5F5", "#7C3AED"]);

    const handleMove = (e: React.MouseEvent<HTMLSpanElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const strength = Math.max(0, 1 - dist / 80);
        // repel from cursor
        x.set(-dx * strength * 0.4);
        y.set(-dy * strength * 0.4);
    };

    const handleLeave = () => {
        x.set(0);
        y.set(0);
    };

    if (char === " ") {
        return <span style={{ display: "inline-block", width: "0.4em" }}>&nbsp;</span>;
    }

    return (
        <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
            style={{
                display: "inline-block",
                fontSize: "clamp(2.5rem, 7vw, 8rem)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 1,
                x: springX,
                y: springY,
                color,
            }}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
        >
            {char}
        </motion.span>
    );
}
