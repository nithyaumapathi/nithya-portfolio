import Tag from "../components/Tag";
import { skills } from "../content/siteData";

export default function Skills() {
  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Skills & Technologies</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/75">
          A practical snapshot of what I use to build, test, and ship enterprise applications. Currently pursuing AWS
          Solutions Architect certification and expanding into cloud-native system design.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((g) => (
          <div key={g.group} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold tracking-tight text-ink">{g.group}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
        <h2 className="text-lg font-semibold tracking-tight text-ink">How I work</h2>
        <div className="mt-3 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-sm font-semibold text-ink">Delivery</p>
            <p className="mt-1 text-sm text-muted">Small PRs, clear ownership, stable releases.</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-sm font-semibold text-ink">Quality</p>
            <p className="mt-1 text-sm text-muted">Automation where it matters, fast feedback loops.</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-sm font-semibold text-ink">Performance</p>
            <p className="mt-1 text-sm text-muted">Measure, optimize queries, simplify flows.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

