import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./content/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0E0E10",
                foreground: "#F5F5F5",
                accent: {
                    DEFAULT: "#7C3AED",
                    alt: "#4F46E5",
                    cyan: "#06B6D4",
                },
                muted: "#A0A0A8",
                surface: "rgba(255,255,255,0.04)",
                border: "rgba(255,255,255,0.08)",
            },
            fontFamily: {
                sans: ["var(--font-sans)", "system-ui", "sans-serif"],
                mono: ["var(--font-mono)", "monospace"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
                "accent-gradient": "linear-gradient(135deg, #7C3AED, #4F46E5, #06B6D4)",
            },
            animation: {
                "fade-up": "fadeUp 0.6s ease forwards",
                "fade-in": "fadeIn 0.4s ease forwards",
                "glow-pulse": "glowPulse 3s ease-in-out infinite",
            },
            keyframes: {
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                glowPulse: {
                    "0%, 100%": { boxShadow: "0 0 20px rgba(124,58,237,0.2)" },
                    "50%": { boxShadow: "0 0 40px rgba(124,58,237,0.5)" },
                },
            },
            typography: {
                invert: {
                    css: {
                        "--tw-prose-body": "#F5F5F5",
                        "--tw-prose-headings": "#fff",
                        "--tw-prose-links": "#7C3AED",
                        "--tw-prose-code": "#06B6D4",
                    },
                },
            },
        },
    },
    plugins: [],
};

export default config;
