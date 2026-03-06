"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    variant?: "solid" | "outline";
}

export default function MagneticButton({
    children,
    href,
    onClick,
    variant = "solid",
}: MagneticButtonProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { left, top, width, height } = ref.current!.getBoundingClientRect();
        setPos({
            x: (e.clientX - (left + width / 2)) * 0.3,
            y: (e.clientY - (top + height / 2)) * 0.3,
        });
    };

    const solidStyles: React.CSSProperties = {
        backgroundColor: "#7C3AED",
        color: "#ffffff",
        border: "none",
        boxShadow: "0 0 28px rgba(124,58,237,0.45)",
    };

    const outlineStyles: React.CSSProperties = {
        backgroundColor: "transparent",
        color: "#F5F5F5",
        border: "1px solid rgba(255,255,255,0.12)",
    };

    const buttonStyles: React.CSSProperties = {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        padding: "14px 28px",
        borderRadius: "9999px",
        fontWeight: 500,
        fontSize: "0.875rem",
        letterSpacing: "0.025em",
        cursor: "pointer",
        userSelect: "none",
        position: "relative",
        overflow: "hidden",
        transition: "background-color 0.3s, box-shadow 0.3s, border-color 0.3s",
        fontFamily: "inherit",
        ...(variant === "solid" ? solidStyles : outlineStyles),
    };

    const inner = (
        <motion.div
            ref={ref}
            animate={{ x: pos.x, y: pos.y }}
            transition={{ type: "spring", stiffness: 350, damping: 18, mass: 0.5 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setPos({ x: 0, y: 0 })}
            style={buttonStyles}
            whileHover={
                variant === "solid"
                    ? { backgroundColor: "#4F46E5", boxShadow: "0 0 45px rgba(124,58,237,0.6)" }
                    : { borderColor: "rgba(124,58,237,0.5)", color: "#7C3AED" }
            }
        >
            {children}
        </motion.div>
    );

    return href ? <a href={href}>{inner}</a> : <div onClick={onClick}>{inner}</div>;
}
