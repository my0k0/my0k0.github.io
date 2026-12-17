import { Link } from "react-router-dom";
import { formatDate, type Post } from "../lib/posts";

export default function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return <p className="muted">No posts yet — check back soon.</p>;
  return (
    <ul className="post-list">
      {posts.map((p) => (
        <li key={p.slug} className="reveal">
          <Link to={`/blog/${p.slug}`} className="post-item">
            <div className="post-meta">
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              <span>·</span>
              <span>{p.readingMinutes} min read</span>
              {p.draft && <span className="draft-badge">Draft</span>}
            </div>
            <h3>{p.title}</h3>
            {p.description && <p>{p.description}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
