"use client";

import { useEffect } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

export default function ScrollGradient() {
    const { scrollYProgress } = useScroll();
    const hue = useTransform(scrollYProgress, [0, 1], [263, 195]); // purple → cyan

    useMotionValueEvent(hue, "change", (val) => {
        document.documentElement.style.setProperty(
            "--scroll-hue",
            `${Math.round(val)}deg`
        );
    });

    useEffect(() => {
        document.documentElement.style.setProperty("--scroll-hue", "263deg");
    }, []);

    return null; // purely side-effect based
}
