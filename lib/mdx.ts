import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content/blog");
const CASE_STUDIES_DIR = path.join(process.cwd(), "content/case-studies");

export interface PostMeta {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    readTime?: string;
    tags?: string[];
}

function readMdxDir(dir: string): PostMeta[] {
    if (!fs.existsSync(dir)) return [];

    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

    return files
        .map((file) => {
            const slug = file.replace(/\.mdx$/, "");
            const raw = fs.readFileSync(path.join(dir, file), "utf-8");
            const { data } = matter(raw);

            return {
                slug,
                title: data.title ?? slug,
                date: data.date ?? "",
                excerpt: data.excerpt ?? "",
                readTime: data.readTime,
                tags: data.tags,
            } as PostMeta;
        })
        .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAllBlogPosts(): PostMeta[] {
    return readMdxDir(BLOG_DIR);
}

export function getAllCaseStudies(): PostMeta[] {
    return readMdxDir(CASE_STUDIES_DIR);
}

export function getBlogPost(slug: string) {
    const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf-8");
    return matter(raw);
}

export function getCaseStudy(slug: string) {
    const filePath = path.join(CASE_STUDIES_DIR, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf-8");
    return matter(raw);
}
