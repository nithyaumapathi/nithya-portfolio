import { certifications, site } from "../content/siteData";

export default function Certifications() {
  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Certifications</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/75">
          Continuous learning in cloud architecture, AI engineering, and open-source collaboration.
        </p>
      </header>

      <div className="space-y-4">
        {certifications.map((c) => (
          <div key={c.name} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold text-ink">{c.name}</h2>
            <p className="mt-2 text-sm text-muted">{c.status}</p>
          </div>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-ink">Open Source Contributions</h2>
        <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
          <p className="text-sm leading-relaxed text-ink/75">{site.openSource}</p>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark"
          >
            View GitHub →
          </a>
        </div>
      </section>
    </section>
  );
}
