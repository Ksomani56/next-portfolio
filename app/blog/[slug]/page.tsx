import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { getAllBlogPosts, getBlogPost } from "@/lib/mdx";
import BlogPostPage from "@/components/ui/BlogPostPage";

/* ─── Static params ───────────────────────────────────────────── */
export async function generateStaticParams() {
    const posts = getAllBlogPosts();
    return posts.map((post) => ({ slug: post.slug }));
}

/* ─── Metadata ────────────────────────────────────────────────── */
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const post = getBlogPost(slug);
    if (!post) return { title: "Post Not Found" };
    return {
        title: post.data.title,
        description: post.data.excerpt,
    };
}

/* ─── MDX options ─────────────────────────────────────────────── */
const mdxOptions = {
    mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug, rehypeHighlight],
    },
};

/* ─── Page ────────────────────────────────────────────────────── */
export default async function BlogSlugPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = getBlogPost(slug);
    if (!post) notFound();

    const { data, content } = post;

    return (
        <BlogPostPage
            title={data.title}
            date={data.date}
            readTime={data.readTime}
            tags={data.tags}
        >
            <MDXRemote source={content} options={mdxOptions} />
        </BlogPostPage>
    );
}
