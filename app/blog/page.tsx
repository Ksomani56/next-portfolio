import type { Metadata } from "next";
import Link from "next/link";
import { getAllBlogPosts } from "@/lib/mdx";

export const metadata: Metadata = {
    title: "Blog",
    description: "Writing on design systems, motion, AI, and building great software.",
};

export default function BlogPage() {
    const posts = getAllBlogPosts();

    return (
        <main style={{ paddingTop: 80, minHeight: "100vh" }}>
            {/* Page header */}
            <div
                style={{
                    padding: "clamp(48px, 7vw, 96px) 5vw clamp(32px, 4vw, 56px)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <p
                    style={{
                        color: "#A0A0A8",
                        fontSize: "0.68rem",
                        fontFamily: "var(--font-geist-mono), monospace",
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        marginBottom: 16,
                    }}
                >
                    Writing
                </p>
                <h1
                    style={{
                        fontSize: "clamp(3rem, 7vw, 7rem)",
                        fontWeight: 900,
                        letterSpacing: "-0.035em",
                        lineHeight: 0.95,
                        color: "#F5F5F5",
                    }}
                >
                    Blog
                </h1>
            </div>

            {/* Post list */}
            <div style={{ maxWidth: 860, padding: "0 5vw" }}>
                {posts.length === 0 ? (
                    <p
                        style={{
                            color: "#A0A0A8",
                            padding: "80px 0",
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "0.85rem",
                        }}
                    >
                        No posts yet.
                    </p>
                ) : (
                    posts.map((post, i) => (
                        <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            style={{ textDecoration: "none", display: "block" }}
                            className="blog-list-item"
                        >
                            <article
                                style={{
                                    padding: "clamp(32px, 4vw, 56px) 0",
                                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                                    display: "grid",
                                    gridTemplateColumns: "1fr auto",
                                    gap: "clamp(24px, 4vw, 64px)",
                                    alignItems: "start",
                                    cursor: "pointer",
                                    transition: "opacity 0.2s",
                                }}
                            >
                                <div>
                                    {/* Index + date row */}
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 14,
                                            marginBottom: 16,
                                        }}
                                    >
                                        <span
                                            style={{
                                                color: "rgba(124,58,237,0.7)",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "0.62rem",
                                                letterSpacing: "0.1em",
                                            }}
                                        >
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span
                                            style={{
                                                color: "#A0A0A8",
                                                fontFamily: "var(--font-geist-mono), monospace",
                                                fontSize: "0.62rem",
                                                letterSpacing: "0.1em",
                                                textTransform: "uppercase",
                                            }}
                                        >
                                            {new Date(post.date).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "short",
                                                day: "numeric",
                                            })}
                                        </span>
                                        {post.readTime && (
                                            <>
                                                <span style={{ color: "rgba(160,160,168,0.3)" }}>·</span>
                                                <span
                                                    style={{
                                                        color: "#A0A0A8",
                                                        fontFamily: "var(--font-geist-mono), monospace",
                                                        fontSize: "0.62rem",
                                                    }}
                                                >
                                                    {post.readTime}
                                                </span>
                                            </>
                                        )}
                                    </div>

                                    {/* Title */}
                                    <h2
                                        style={{
                                            fontSize: "clamp(1.2rem, 2.5vw, 2rem)",
                                            fontWeight: 700,
                                            letterSpacing: "-0.02em",
                                            lineHeight: 1.2,
                                            color: "#F5F5F5",
                                            marginBottom: 12,
                                            transition: "color 0.25s",
                                        }}
                                        className="blog-title"
                                    >
                                        {post.title}
                                    </h2>

                                    {/* Excerpt */}
                                    <p
                                        style={{
                                            color: "#A0A0A8",
                                            fontSize: "0.93rem",
                                            lineHeight: 1.7,
                                            fontWeight: 300,
                                            maxWidth: 600,
                                            marginBottom: 16,
                                        }}
                                    >
                                        {post.excerpt}
                                    </p>

                                    {/* Tags */}
                                    {post.tags && post.tags.length > 0 && (
                                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                                            {post.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    style={{
                                                        padding: "3px 10px",
                                                        borderRadius: 9999,
                                                        border: "1px solid rgba(255,255,255,0.07)",
                                                        color: "#A0A0A8",
                                                        fontSize: "0.62rem",
                                                        fontFamily: "var(--font-geist-mono), monospace",
                                                        letterSpacing: "0.07em",
                                                    }}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Arrow */}
                                <div
                                    style={{
                                        paddingTop: 6,
                                        color: "#A0A0A8",
                                        transition: "color 0.25s, transform 0.25s",
                                        flexShrink: 0,
                                    }}
                                    className="blog-arrow"
                                >
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path
                                            d="M4 10h12M12 6l4 4-4 4"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </article>
                        </Link>
                    ))
                )}
            </div>

            <style>{`
        .blog-list-item:hover .blog-title { color: #7C3AED; }
        .blog-list-item:hover .blog-arrow { color: #7C3AED; transform: translateX(4px); }
        .blog-list-item:hover article { opacity: 1; }
      `}</style>
        </main>
    );
}
