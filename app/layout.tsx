import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import LenisProvider from "@/components/layout/LenisProvider";
import PageTransition from "@/components/animations/PageTransition";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollGradient from "@/components/ui/ScrollGradient";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Krishna Somani",
    template: "%s | Krishna Somani",
  },
  description: "Creative developer portfolio — crafting expressive digital experiences.",
  keywords: ["krishna somani", "portfolio", "developer", "design", "creative", "motion", "interaction"],
  authors: [{ name: "Krishna Somani" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Krishna Somani",
    description: "Creative developer portfolio — crafting expressive digital experiences.",
    siteName: "Krishna Somani",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Somani",
    description: "Creative developer portfolio — crafting expressive digital experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body
        style={{
          backgroundColor: "#0E0E10",
          color: "#F5F5F5",
          fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
          overflowX: "hidden",
        }}
      >
        {/* Scroll-driven background hue layer */}
        <div className="scroll-hue-layer" aria-hidden />

        <LenisProvider>
          {/* Global cursor */}
          <CustomCursor />

          {/* Scroll hue updater (side-effect only) */}
          <ScrollGradient />

          <Navbar />
          <PageTransition>
            {children}
          </PageTransition>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
