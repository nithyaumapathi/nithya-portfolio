import React from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getPostBySlug } from "../content/blogPosts";

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <section>
        <h1 className="text-2xl font-semibold tracking-tight">Post not found</h1>
        <p className="mt-2 text-sm text-muted">This article doesn’t exist (or the link is wrong).</p>
        <div className="mt-5">
          <Link to="/blog" className="text-sm font-semibold text-accent hover:underline">
            Back to blog →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="prose prose-slate max-w-none">
      <Link to="/blog" className="not-prose text-sm font-semibold text-accent hover:underline">
        ← Back to blog
      </Link>

      <header className="not-prose mt-5">
        <p className="text-sm text-muted">{new Date(post.date).toLocaleDateString()}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{post.title}</h1>
      </header>

      <div className="mt-6 rounded-2xl border border-black/10 bg-white/70 p-6">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
      </div>
    </article>
  );
}

