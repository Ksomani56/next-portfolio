"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
];

/* ─── Animated nav link with slide-in underline ──────────────── */
function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
    const [hovered, setHovered] = useState(false);

    return (
        <li style={{ position: "relative" }}>
            <Link
                href={href}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                style={{
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    textDecoration: "none",
                    color: active ? "#F5F5F5" : "#A0A0A8",
                    transition: "color 0.2s",
                    paddingBottom: 4,
                    position: "relative",
                    display: "inline-block",
                }}
            >
                {label}
                {/* Underline */}
                <span
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        height: 1,
                        width: "100%",
                        background: "linear-gradient(90deg, #7C3AED, #06B6D4)",
                        transform: (hovered || active) ? "scaleX(1)" : "scaleX(0)",
                        transformOrigin: "left",
                        transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1)",
                        borderRadius: 1,
                    }}
                />
            </Link>
        </li>
    );
}

/* ─── Sun / Moon toggle icon ──────────────────────────────────── */
function ThemeToggle({ theme, toggle }: { theme: string; toggle: () => void }) {
    return (
        <button
            onClick={toggle}
            aria-label="Toggle theme"
            style={{
                background: "none",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "9999px",
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#A0A0A8",
                cursor: "pointer",
                transition: "border-color 0.3s, color 0.3s",
                flexShrink: 0,
            }}
        >
            <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                    <motion.svg
                        key="moon"
                        initial={{ rotate: -30, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 30, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    >
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </motion.svg>
                ) : (
                    <motion.svg
                        key="sun"
                        initial={{ rotate: 30, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -30, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="5" />
                        <line x1="12" y1="1" x2="12" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="23" />
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                        <line x1="1" y1="12" x2="3" y2="12" />
                        <line x1="21" y1="12" x2="23" y2="12" />
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                    </motion.svg>
                )}
            </AnimatePresence>
        </button>
    );
}

/* ─── Navbar ──────────────────────────────────────────────────── */
export default function Navbar() {
    const pathname = usePathname();
    const [theme, setTheme] = useState("dark");
    const [scrolled, setScrolled] = useState(false);

    // Persist theme
    useEffect(() => {
        const saved = localStorage.getItem("theme") || "dark";
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
    }, []);

    const toggleTheme = () => {
        const next = theme === "dark" ? "light" : "dark";
        setTheme(next);
        localStorage.setItem("theme", next);
        document.documentElement.setAttribute("data-theme", next);
    };

    // Navbar shadow on scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                padding: "16px 5vw",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
                background: "rgba(14,14,16,0.82)",
                boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.3)" : "none",
                transition: "box-shadow 0.4s",
            }}
        >
            <nav
                style={{
                    maxWidth: 1200,
                    margin: "0 auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                }}
            >
                {/* Logo */}
                <Link
                    href="/"
                    style={{
                        fontFamily: "var(--font-geist-sans), sans-serif",
                        fontSize: "1.1rem",
                        fontWeight: 700,
                        color: "#F5F5F5",
                        textDecoration: "none",
                        letterSpacing: "-0.01em",
                        flexShrink: 0,
                    }}
                >
                    Krishna Somani
                </Link>

                {/* Nav links */}
                <ul style={{ display: "flex", alignItems: "center", gap: 32, listStyle: "none" }}>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.href}
                            href={link.href}
                            label={link.label}
                            active={pathname === link.href}
                        />
                    ))}
                </ul>

                {/* Right side: theme toggle + CTA */}
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <ThemeToggle theme={theme} toggle={toggleTheme} />
                    <motion.div
                        whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(124,58,237,0.35)" }}
                        whileTap={{ scale: 0.97 }}
                        style={{ display: "inline-block" }}
                    >
                        <Link
                            href="/contact"
                            style={{
                                fontSize: "0.8rem",
                                padding: "8px 18px",
                                borderRadius: 9999,
                                border: "1px solid rgba(255,255,255,0.12)",
                                color: "#F5F5F5",
                                textDecoration: "none",
                                transition: "border-color 0.3s",
                                display: "inline-block",
                            }}
                        >
                            Let&apos;s talk
                        </Link>
                    </motion.div>
                </div>
            </nav>
        </motion.header>
    );
}
