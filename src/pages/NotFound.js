import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section>
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/75">
        The page you’re looking for doesn’t exist. If you followed a link, it may be outdated.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-soft">
          Go home
        </Link>
        <Link
          to="/projects"
          className="rounded-xl border border-black/10 bg-white/70 px-5 py-3 text-sm font-semibold text-ink hover:bg-white"
        >
          View projects
        </Link>
      </div>
    </section>
  );
}

