import { TimelineItem } from "../components/TimelineItem";
import { experience } from "../content/siteData";

export default function ExperiencePage() {
  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Experience</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/75">
          2.5+ years across enterprise banking software, full-stack development, and internal automation systems.
        </p>
      </header>

      <div className="space-y-8 border-l-2 border-blue-100 pl-6">
        {experience.map((item) => (
          <TimelineItem key={(item.company || item.title) + item.start} item={item} />
        ))}
      </div>
    </section>
  );
}
