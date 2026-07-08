import Tag from "./Tag";

function categoryStyle(category) {
  if (category === "Freelance") return "bg-blue-100 text-accent";
  if (category === "Internal") return "bg-amber-100 text-amber-800";
  return "bg-gray-100 text-muted";
}

export default function ProjectFlashcard({ project }) {
  return (
    <article
      id={project.slug}
      className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card transition hover:shadow-card-hover"
    >
      {project.images?.length ? (
        <div className="grid grid-cols-2 gap-1 bg-gray-100 p-1 sm:grid-cols-4">
          {project.images.map((img) => (
            <figure key={img.src} className="group relative overflow-hidden rounded-lg bg-white">
              <img
                src={img.src}
                alt={img.caption}
                className="h-28 w-full object-cover object-top transition duration-300 group-hover:scale-105 sm:h-32"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-2 text-[10px] leading-tight text-white opacity-0 transition group-hover:opacity-100">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="flex h-24 items-center justify-center bg-gradient-to-r from-blue-50 to-gray-50 px-6">
          <p className="text-sm font-medium text-muted">{project.category} project</p>
        </div>
      )}

      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-xl font-semibold tracking-tight text-ink">{project.title}</h2>
          {project.category ? (
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryStyle(project.category)}`}>
              {project.category}
            </span>
          ) : null}
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        {project.impact?.length ? (
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/75">
            {project.impact.map((i) => (
              <li key={i} className="list-disc ml-5">
                {i}
              </li>
            ))}
          </ul>
        ) : null}

        {project.note ? (
          <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-800">
            {project.note}
          </p>
        ) : null}

        {project.links?.length ? (
          <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-4">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noreferrer" : undefined}
                className="inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark"
              >
                {l.label} →
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
