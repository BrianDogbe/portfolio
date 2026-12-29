import type { Metadata } from "next";
import { PostList } from "@/components/PostList";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Short notes by Brian Dela Dogbe on problems solved while building real web apps for clients in Ghana.",
  openGraph: {
    title: "Writing | Brian Dela Dogbe",
    url: "/writing",
  },
};

export default function WritingPage() {
  return (
    <>
      <section className="project-hero" aria-labelledby="writing-title">
        <div className="wrap">
          <h1 id="writing-title" className="post-title">
            Writing
          </h1>
          <span className="bar" aria-hidden="true" />
          <p className="project-hero-summary">
            Short notes on problems I&apos;ve solved while building real web apps for clients.
          </p>
        </div>
      </section>

      <div className="section">
        <div className="wrap">
          <PostList posts={posts} headingLevel={2} />
        </div>
      </div>
    </>
  );
}
