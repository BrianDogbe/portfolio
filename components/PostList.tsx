import Link from "next/link";
import { formatDate } from "@/components/PostBody";
import type { Post } from "@/lib/posts";

// A list of posts, newest first: title, date and a one-line summary.
export function PostList({ posts, headingLevel = 3 }: { posts: Post[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <ul className="post-list">
      {sorted.map((post) => (
        <li key={post.slug} className="post-card">
          <Heading className="post-card-title">
            <Link href={`/writing/${post.slug}`}>{post.title}</Link>
          </Heading>
          <p className="post-card-date">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
          <p className="post-card-summary">{post.summary}</p>
        </li>
      ))}
    </ul>
  );
}
