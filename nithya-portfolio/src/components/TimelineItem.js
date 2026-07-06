export function TimelineItem({ item }) {
  return (
    <div className="relative pl-6">
      <div className="absolute left-0 top-2 h-2.5 w-2.5 rounded-full bg-accent" />
      <p className="text-sm text-muted">
        {item.start} — {item.end}
        {item.location ? ` • ${item.location}` : ""}
      </p>
      {item.isProject ? (
        <>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink">{item.title}</h3>
          {item.techStack ? <p className="mt-1 text-sm text-muted">{item.techStack}</p> : null}
        </>
      ) : (
        <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink">
          {item.title} <span className="text-muted">@</span> {item.company}
        </h3>
      )}
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/75">
        {item.highlights.map((h) => (
          <li key={h} className="list-disc ml-5">
            {h}
          </li>
        ))}
      </ul>
      {item.recognition ? (
        <p className="mt-3 rounded-lg bg-blue-50 px-3 py-2 text-sm text-accent">
          {item.recognition}
        </p>
      ) : null}
    </div>
  );
}
