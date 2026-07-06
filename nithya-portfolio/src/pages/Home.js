import { Link } from "react-router-dom";
import Tag from "../components/Tag";
import { experience, projects, site } from "../content/siteData";

export default function Home() {
  const recent = experience[0];

  return (
    <section>
      <div className="flex flex-col gap-10">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-accent">
            Software Engineer & Freelancer
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Open Source Contributor
          </p>

          <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">
            Building scalable enterprise systems with a{" "}
            <span className="text-accent">performance-first</span> mindset.
          </h1>

          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-ink/75">{site.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
            >
              View projects
            </Link>
            <Link
              to="/experience"
              className="inline-flex items-center justify-center rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-ink hover:border-accent hover:text-accent"
            >
              Experience
            </Link>
            <a
              href={site.resumePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-ink hover:border-accent hover:text-accent"
            >
              Download resume
            </a>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
            <p className="text-sm font-semibold text-accent">Now</p>
            <p className="mt-2 text-sm text-ink">
              {recent.title} @ {recent.company}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag>Java</Tag>
              <Tag>Spring Boot</Tag>
              <Tag>MySQL</Tag>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
            <p className="text-sm font-semibold text-accent">Freelancer</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{site.freelancer}</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
            <p className="text-sm font-semibold text-accent">Open Source</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{site.openSource}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold text-ink">Featured project</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-[1fr_2fr] md:items-center">
            {projects[0].images?.[0] ? (
              <img
                src={projects[0].images[0].src}
                alt={projects[0].title}
                className="h-40 w-full rounded-xl border border-gray-200 object-cover object-top"
              />
            ) : null}
            <div>
              <p className="font-semibold text-ink">{projects[0].title}</p>
              <p className="mt-1 text-sm text-muted">{projects[0].summary}</p>
              <Link to="/projects" className="mt-3 inline-block text-sm font-semibold text-accent hover:underline">
                See all projects →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
