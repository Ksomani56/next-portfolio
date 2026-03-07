"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const dotX = useMotionValue(-100);
    const dotY = useMotionValue(-100);

    const ringX = useSpring(dotX, { stiffness: 180, damping: 18, mass: 0.6 });
    const ringY = useSpring(dotY, { stiffness: 180, damping: 18, mass: 0.6 });

    const isHovering = useRef(false);
    const ringRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const move = (e: MouseEvent) => {
            dotX.set(e.clientX);
            dotY.set(e.clientY);
        };

        const onEnter = () => {
            isHovering.current = true;
            if (ringRef.current) {
                ringRef.current.style.transform += " scale(2.2)";
                ringRef.current.style.borderColor = "rgba(124,58,237,0.8)";
                ringRef.current.style.backgroundColor = "rgba(124,58,237,0.08)";
            }
        };

        const onLeave = () => {
            isHovering.current = false;
            if (ringRef.current) {
                ringRef.current.style.borderColor = "rgba(124,58,237,0.5)";
                ringRef.current.style.backgroundColor = "transparent";
            }
        };

        window.addEventListener("mousemove", move);

        // Attach to interactive elements
        const attach = () => {
            document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
                el.addEventListener("mouseenter", onEnter);
                el.addEventListener("mouseleave", onLeave);
            });
        };

        attach();
        // Re-attach after hydration
        const observer = new MutationObserver(attach);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener("mousemove", move);
            observer.disconnect();
        };
    }, [dotX, dotY]);

    return (
        <>
            {/* Dot */}
            <motion.div
                className="custom-cursor-element"
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    x: dotX,
                    y: dotY,
                    translateX: "-50%",
                    translateY: "-50%",
                    width: 6,
                    height: 6,
                    borderRadius: "9999px",
                    backgroundColor: "#7C3AED",
                    zIndex: 2147483647, // Max z-index to overlay Next.js error console
                    pointerEvents: "none",
                }}
            />

            {/* Glow ring */}
            <motion.div
                ref={ringRef}
                className="custom-cursor-element"
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    x: ringX,
                    y: ringY,
                    translateX: "-50%",
                    translateY: "-50%",
                    width: 36,
                    height: 36,
                    borderRadius: "9999px",
                    border: "1px solid rgba(124,58,237,0.5)",
                    boxShadow: "0 0 12px rgba(124,58,237,0.25)",
                    zIndex: 2147483646, // Max z-index to overlay Next.js error console
                    pointerEvents: "none",
                    transition: "width 0.25s, height 0.25s, border-color 0.25s, background-color 0.25s",
                }}
            />

            {/* Hide native cursor globally ONLY on desktop */}
            <style>{`
                @media (pointer: fine) {
                    * { cursor: none !important; }
                }
                @media (hover: none) and (pointer: coarse), (max-width: 768px) {
                    .custom-cursor-element {
                        display: none !important;
                        opacity: 0 !important;
                    }
                }
            `}</style>
        </>
    );
}
