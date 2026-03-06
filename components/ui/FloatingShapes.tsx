"use client";

import { motion } from "framer-motion";

const blobs = [
    {
        id: 1,
        size: 560,
        color: "rgba(124, 58, 237, 0.18)",
        x: "-10%",
        y: "-5%",
        duration: 18,
        delay: 0,
    },
    {
        id: 2,
        size: 400,
        color: "rgba(79, 70, 229, 0.14)",
        x: "60%",
        y: "10%",
        duration: 22,
        delay: 3,
    },
    {
        id: 3,
        size: 300,
        color: "rgba(6, 182, 212, 0.10)",
        x: "75%",
        y: "55%",
        duration: 26,
        delay: 6,
    },
    {
        id: 4,
        size: 220,
        color: "rgba(124, 58, 237, 0.10)",
        x: "20%",
        y: "70%",
        duration: 20,
        delay: 9,
    },
];

export default function FloatingShapes() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
            {blobs.map((blob) => (
                <motion.div
                    key={blob.id}
                    className="absolute rounded-full"
                    style={{
                        width: blob.size,
                        height: blob.size,
                        left: blob.x,
                        top: blob.y,
                        background: `radial-gradient(circle at 40% 40%, ${blob.color}, transparent 70%)`,
                        filter: "blur(60px)",
                    }}
                    animate={{
                        x: [0, 30, -20, 15, 0],
                        y: [0, -25, 20, -10, 0],
                        scale: [1, 1.06, 0.96, 1.03, 1],
                    }}
                    transition={{
                        duration: blob.duration,
                        delay: blob.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Grid dots pattern — subtle */}
            <div
                className="absolute inset-0 opacity-[0.025]"
                style={{
                    backgroundImage:
                        "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                }}
            />
        </div>
    );
}
