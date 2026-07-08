import { Link } from "react-router-dom";
import Tag from "../components/Tag";
import { blogPosts } from "../content/blogPosts";

export default function Blog() {
  const posts = [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Blog</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/75">
          Notes on AWS deployment, testing, and practical engineering habits.
        </p>
      </header>

      <div className="grid gap-5">
        {posts.map((p) => (
          <article key={p.slug} className="rounded-2xl border border-black/10 bg-white/70 p-6">
            <p className="text-sm text-muted">{new Date(p.date).toLocaleDateString()}</p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">
              <Link to={`/blog/${p.slug}`} className="hover:underline">
                {p.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{p.excerpt}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <div className="mt-4">
              <Link to={`/blog/${p.slug}`} className="text-sm font-semibold text-accent hover:underline">
                Read more →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}