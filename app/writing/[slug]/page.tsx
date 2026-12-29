import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostBody, formatDate } from "@/components/PostBody";
import { posts } from "@/lib/posts";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: `${post.title} | Brian Dela Dogbe`,
      description: post.summary,
      url: `/writing/${post.slug}`,
      publishedTime: post.date,
      authors: ["Brian Dela Dogbe"],
    },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return notFound();

  return (
    <>
      <section className="project-hero" aria-labelledby="post-title">
        <div className="wrap">
          <Link href="/writing" className="back-link">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            All writing
          </Link>
          <h1 id="post-title" className="post-title">
            {post.title}
          </h1>
          <span className="bar" aria-hidden="true" />
          <p className="project-hero-summary">{post.summary}</p>
          <p className="post-date">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
        </div>
      </section>

      <div className="section">
        <div className="wrap">
          <article aria-labelledby="post-title">
            <PostBody blocks={post.blocks} />
          </article>
        </div>
      </div>
    </>
  );
}
