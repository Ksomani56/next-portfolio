"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function PageTransition({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={pathname}
                initial={{
                    opacity: 0,
                    filter: "blur(8px)",
                    y: 12,
                }}
                animate={{
                    opacity: 1,
                    filter: "blur(0px)",
                    y: 0,
                }}
                exit={{
                    opacity: 0,
                    filter: "blur(6px)",
                    y: -8,
                }}
                transition={{
                    duration: 0.55,
                    delay: 0.05,
                    ease: [0.22, 1, 0.36, 1],
                    filter: { duration: 0.45 },
                }}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
}
