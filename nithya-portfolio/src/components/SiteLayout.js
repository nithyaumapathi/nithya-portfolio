import React, { useMemo } from "react";
import { NavLink, Link } from "react-router-dom";
import { site } from "../content/siteData";
import { IconGitHub, IconLinkedIn, IconMail, IconPin } from "./Icons";

function navLinkClass(isActive) {
  return [
    "px-3 py-2 text-sm font-medium transition rounded-lg",
    isActive ? "text-accent bg-blue-50" : "text-ink/70 hover:text-accent hover:bg-blue-50/60",
  ].join(" ");
}

function useNavItems() {
  return useMemo(
    () => [
      { to: "/", label: "Home" },
      { to: "/about", label: "About" },
      { to: "/skills", label: "Skills" },
      { to: "/projects", label: "Projects" },
      { to: "/experience", label: "Experience" },
      { to: "/certifications", label: "Certifications" },
      { to: "/contact", label: "Contact" },
    ],
    []
  );
}

export default function SiteLayout({ children }) {
  const navItems = useNavItems();

  return (
    <div className="min-h-dvh bg-white">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-6 md:px-8 md:py-10">
        <div className="grid gap-8 lg:grid-cols-[440px_1fr] lg:gap-12">
          <aside className="lg:sticky lg:top-8 h-fit">
            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-card">
              <div className="flex items-start gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-2xl font-bold text-accent">
                  NU
                </div>
                <div className="min-w-0 pt-1">
                  <Link to="/" className="block text-xl font-semibold leading-tight tracking-tight text-ink hover:text-accent">
                    {site.name}
                  </Link>
                  <p className="mt-1.5 text-sm font-medium text-accent">{site.title}</p>
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted">
                    <IconPin className="h-4 w-4 shrink-0" />
                    <span>{site.location}</span>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink/75">{site.tagline}</p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <p className="rounded-xl bg-blue-50 px-4 py-3 text-sm leading-relaxed text-accent">
                  {site.freelancer}
                </p>
                <p className="rounded-xl bg-gray-50 px-4 py-3 text-sm leading-relaxed text-ink/75">
                  {site.openSource}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-medium text-white hover:bg-accent-dark"
                >
                  <IconMail className="h-4 w-4" />
                  Email
                </a>
                <a
                  href={site.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent"
                >
                  Resume
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent"
                >
                  <IconLinkedIn className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent"
                >
                  <IconGitHub className="h-4 w-4" />
                  GitHub
                </a>
              </div>

              <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">Current focus</p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-ink">{site.focus}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{site.focusNote}</p>
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end">
              <nav className="flex flex-wrap justify-end gap-1 sm:gap-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) => navLinkClass(isActive)}
                    end={item.to === "/"}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </header>

            <main>{children}</main>

            <footer className="mt-10 border-t border-gray-200 pt-6 text-sm text-muted">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>© {new Date().getFullYear()} {site.name}</span>
                <span>Built with React • AWS-ready</span>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
