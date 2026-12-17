import { useMemo, useState } from "react";
import { posts } from "../lib/posts";
import PostList from "../components/PostList";

export default function Blog() {
  const [tag, setTag] = useState<string | null>(null);
  const tags = useMemo(() => [...new Set(posts.flatMap((p) => p.tags))].sort(), []);
  const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;

  return (
    <section className="page">
      <div className="section-head reveal visible">
        <span className="eyebrow">Blog</span>
        <h1>Writing</h1>
        <p className="section-sub">Notes on web development, things I've built, and lessons from production.</p>
      </div>
      {tags.length > 0 && (
        <div className="tag-filter">
          <button className={!tag ? "active" : ""} onClick={() => setTag(null)}>All</button>
          {tags.map((t) => (
            <button key={t} className={tag === t ? "active" : ""} onClick={() => setTag(t)}>{t}</button>
          ))}
        </div>
      )}
      <PostList key={tag ?? "all"} posts={shown} />
    </section>
  );
}
