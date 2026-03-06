"use client";

import { motion } from "framer-motion";

export default function BackgroundGrid() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{
                position: "absolute",
                inset: 0,
                zIndex: 0,
                pointerEvents: "none",
                overflow: "hidden",
            }}
            aria-hidden
        >
            {/* Dot grid via SVG pattern */}
            <svg
                width="100%"
                height="100%"
                xmlns="http://www.w3.org/2000/svg"
                style={{ position: "absolute", inset: 0 }}
            >
                <defs>
                    <pattern
                        id="dot-grid"
                        x="0"
                        y="0"
                        width="36"
                        height="36"
                        patternUnits="userSpaceOnUse"
                    >
                        <circle cx="1.5" cy="1.5" r="1" fill="rgba(255,255,255,0.07)" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#dot-grid)" />
            </svg>

            {/* Animated glow blob behind grid */}
            <motion.div
                animate={{
                    scale: [1, 1.08, 1],
                    opacity: [0.12, 0.2, 0.12],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: "absolute",
                    top: "20%",
                    left: "30%",
                    width: 600,
                    height: 600,
                    borderRadius: "9999px",
                    background: "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)",
                    filter: "blur(60px)",
                    transform: "translate(-50%, -50%)",
                }}
            />
        </motion.div>
    );
}
