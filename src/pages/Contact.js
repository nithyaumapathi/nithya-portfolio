import React, { useMemo, useState } from "react";
import { site } from "../content/siteData";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const { mailtoHref, gmailHref } = useMemo(() => {
    const subject = encodeURIComponent(`Portfolio contact — ${name || "Hello"}`);
    const body = encodeURIComponent(
      `Hi Nithya,\n\n${message || ""}\n\n—\nFrom: ${name || ""}\nEmail: ${email || ""}`
    );
    return {
      mailtoHref: `mailto:${site.email}?subject=${subject}&body=${body}`,
      gmailHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=${subject}&body=${body}`,
    };
  }, [name, email, message]);

  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Contact</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/75">
          Want to discuss a role, project, or collaboration? Send a message and I’ll get back to you.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-[1fr_0.9fr]">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
          <h2 className="text-lg font-semibold tracking-tight">Send a message</h2>
          <form
            className="mt-4 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(gmailHref, "_blank", "noopener,noreferrer");
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-ink">Name</span>
                <input
                  className="mt-1 w-full rounded-xl border border-black/10 bg-white/80 px-4 py-3 text-sm outline-none ring-0 focus:border-ring/40 focus:ring-4 focus:ring-ring/10"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-ink">Email</span>
                <input
                  className="mt-1 w-full rounded-xl border border-black/10 bg-white/80 px-4 py-3 text-sm outline-none ring-0 focus:border-ring/40 focus:ring-4 focus:ring-ring/10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  type="email"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-medium text-ink">Message</span>
              <textarea
                className="mt-1 min-h-36 w-full resize-y rounded-xl border border-black/10 bg-white/80 px-4 py-3 text-sm outline-none ring-0 focus:border-ring/40 focus:ring-4 focus:ring-ring/10"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what you’re looking for…"
              />
            </label>
            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
              >
                Open Gmail draft
              </button>
              <a
                href={mailtoHref}
                className="rounded-xl border border-black/10 bg-white/70 px-5 py-3 text-sm font-semibold text-ink hover:bg-white"
              >
                Use email app
              </a>
            </div>
          </form>
          <p className="mt-3 text-xs text-muted">
            Opens a draft in Gmail or your email app (no data is stored on a server).
          </p>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold tracking-tight">Details</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">Email</dt>
                <dd className="truncate font-medium text-ink">
                  <a className="hover:underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">LinkedIn</dt>
                <dd className="truncate font-medium text-ink">
                  <a className="hover:underline" href={site.linkedin} target="_blank" rel="noreferrer">
                    {site.linkedin.replace("https://", "")}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">Phone</dt>
                <dd className="font-medium text-ink">
                  <a className="hover:underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">GitHub</dt>
                <dd className="truncate font-medium text-ink">
                  <a className="hover:underline" href={site.github} target="_blank" rel="noreferrer">
                    github.com/nithyaumapathi
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">Location</dt>
                <dd className="font-medium text-ink">{site.location}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
            <h2 className="text-lg font-semibold tracking-tight">What I’m looking for</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">
              Java backend and full-stack development roles, with opportunities to grow in AWS and cloud-based applications. {site.relocation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}