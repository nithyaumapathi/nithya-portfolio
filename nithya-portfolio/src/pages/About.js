import { Link } from "react-router-dom";
import Tag from "../components/Tag";
import { achievements, coreCompetencies, education, site } from "../content/siteData";

export default function About() {
  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">About Me</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink/75">{site.summary}</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold text-ink">Freelancer</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">{site.freelancer}</p>
          <Link to="/projects" className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">
            View freelance projects →
          </Link>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold text-ink">Open Source</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">{site.openSource}</p>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-sm font-semibold text-accent hover:underline"
          >
            View GitHub profile →
          </a>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-ink">Education</h2>
        <div className="mt-4 space-y-4">
          {education.map((e) => (
            <div key={e.school} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
              <p className="text-sm text-muted">
                {e.when} • {e.location}
              </p>
              <p className="mt-1 font-semibold text-ink">{e.school}</p>
              <p className="mt-1 text-sm text-ink/75">{e.degree}</p>
              {e.details?.map((d) => (
                <p key={d} className="mt-2 text-sm text-muted">
                  {d}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-ink">Achievements</h2>
        <ul className="mt-4 space-y-2 rounded-2xl border border-gray-200 bg-white p-5 shadow-card text-sm leading-relaxed text-ink/75">
          {achievements.map((a) => (
            <li key={a} className="list-disc ml-5 py-1">
              {a}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-ink">Core Competencies</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {coreCompetencies.map((c) => (
            <Tag key={c}>{c}</Tag>
          ))}
        </div>
      </section>
    </section>
  );
}
