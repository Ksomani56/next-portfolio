"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const socials = [
    {
        label: "GitHub",
        href: "https://github.com",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
        ),
    },
    {
        label: "Twitter / X",
        href: "https://twitter.com",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "https://linkedin.com",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
];

const footerLinks = [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
];

export default function Footer() {
    return (
        <footer
            style={{
                position: "relative",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                padding: "clamp(48px, 6vw, 80px) 5vw clamp(32px, 4vw, 48px)",
                overflow: "hidden",
            }}
        >
            {/* Gradient top accent */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: "5%",
                    right: "5%",
                    height: 1,
                    background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.5), rgba(6,182,212,0.4), transparent)",
                    pointerEvents: "none",
                }}
            />

            {/* Footer glow */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 400,
                    height: 200,
                    background: "radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                {/* Top row */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 40,
                        marginBottom: 56,
                    }}
                >
                    {/* Brand */}
                    <div>
                        <Link
                            href="/"
                            style={{
                                fontFamily: "var(--font-geist-sans), sans-serif",
                                fontSize: "1.2rem",
                                fontWeight: 700,
                                color: "#F5F5F5",
                                textDecoration: "none",
                                letterSpacing: "-0.01em",
                                display: "block",
                                marginBottom: 12,
                            }}
                        >
                            Krishna Somani
                        </Link>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.88rem",
                                lineHeight: 1.7,
                                maxWidth: 280,
                                fontWeight: 300,
                            }}
                        >
                            Crafting expressive digital experiences where design meets engineering.
                        </p>
                    </div>

                    {/* Nav links */}
                    <nav>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.65rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                                marginBottom: 16,
                            }}
                        >
                            Navigation
                        </p>
                        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                            {footerLinks.map((l) => (
                                <li key={l.href}>
                                    <Link
                                        href={l.href}
                                        style={{
                                            color: "#A0A0A8",
                                            fontSize: "0.88rem",
                                            textDecoration: "none",
                                            transition: "color 0.2s",
                                        }}
                                        className="footer-link"
                                    >
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* CTA */}
                    <div>
                        <p
                            style={{
                                color: "#A0A0A8",
                                fontSize: "0.65rem",
                                fontFamily: "var(--font-geist-mono), monospace",
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                                marginBottom: 16,
                            }}
                        >
                            Available for work
                        </p>
                        <motion.div
                            whileHover={{ scale: 1.04, boxShadow: "0 0 24px rgba(124,58,237,0.4)" }}
                            whileTap={{ scale: 0.97 }}
                            style={{ display: "inline-block" }}
                        >
                            <Link
                                href="/contact"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    padding: "10px 22px",
                                    borderRadius: 9999,
                                    background: "linear-gradient(135deg, #7C3AED, #4F46E5)",
                                    color: "#fff",
                                    fontSize: "0.82rem",
                                    fontWeight: 500,
                                    textDecoration: "none",
                                    letterSpacing: "0.02em",
                                }}
                            >
                                Get in touch
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* Bottom row */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 16,
                        paddingTop: 32,
                        borderTop: "1px solid rgba(255,255,255,0.05)",
                    }}
                >
                    <p
                        style={{
                            color: "rgba(160,160,168,0.5)",
                            fontSize: "0.75rem",
                            fontFamily: "var(--font-geist-mono), monospace",
                            letterSpacing: "0.06em",
                        }}
                    >
                        © {new Date().getFullYear()} Krishna Somani. Crafted with precision.
                    </p>

                    {/* Socials */}
                    <div style={{ display: "flex", gap: 16 }}>
                        {socials.map((s) => (
                            <motion.a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={s.label}
                                whileHover={{ y: -2, color: "#7C3AED" }}
                                style={{
                                    color: "rgba(160,160,168,0.5)",
                                    transition: "color 0.2s",
                                    display: "flex",
                                }}
                            >
                                {s.icon}
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`.footer-link:hover { color: #F5F5F5; }`}</style>
        </footer>
    );
}
