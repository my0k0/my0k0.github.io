import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { formatDate, getPost } from "../lib/posts";
import { profile } from "../data";
import NotFound from "./NotFound";

export default function PostPage() {
  const { slug = "" } = useParams();
  const post = getPost(slug);

  useEffect(() => {
    document.title = post ? `${post.title} — ${profile.name}` : `${profile.name} — ${profile.role}`;
    return () => { document.title = `${profile.name} — ${profile.role}`; };
  }, [post]);

  if (!post) return <NotFound />;

  return (
    <article className="page post">
      <Link to="/blog" className="back-link">← All posts</Link>
      <header className="post-header">
        <div className="post-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>·</span>
          <span>{post.readingMinutes} min read</span>
          {post.draft && <span className="draft-badge">Draft</span>}
        </div>
        <h1>{post.title}</h1>
        {post.description && <p className="lead">{post.description}</p>}
        {post.tags.length > 0 && (
          <div className="tags">{post.tags.map((t) => <span key={t}>{t}</span>)}</div>
        )}
      </header>
      <div className="prose">
        <Markdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          components={{
            a: ({ href = "", children }) =>
              href.startsWith("/") ? (
                <Link to={href}>{children}</Link>
              ) : (
                <a href={href} target="_blank" rel="noopener">{children}</a>
              ),
          }}
        >
          {post.content}
        </Markdown>
      </div>
      <footer className="post-footer">
        <p>Thanks for reading! Questions or feedback? <a href={`mailto:${profile.email}`}>Send me an email</a>.</p>
      </footer>
    </article>
  );
}
