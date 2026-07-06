import ProjectFlashcard from "../components/ProjectFlashcard";
import { projects } from "../content/siteData";

export default function Projects() {
  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Projects</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/75">
          Freelance work with live deployments, internal tools built during employment, and personal projects — each
          shown as a project flashcard with proof screenshots where available.
        </p>
      </header>

      <div className="grid gap-8">
        {projects.map((p) => (
          <ProjectFlashcard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
