import {
  ArrowUpRight,
  ExternalLink,
  Layers3,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    title: "Project One",
    category: "Full Stack Application",
    description:
      "Replace this placeholder with a real project description explaining the problem, solution and technologies used.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    liveDemo: "#",
  },
  {
    title: "Project Two",
    category: "Modern Web Interface",
    description:
      "Replace this placeholder with details about a responsive interface or frontend application you have actually built.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    liveDemo: "#",
  },
  {
    title: "Project Three",
    category: "REST API Project",
    description:
      "Replace this placeholder with a real API project and explain its architecture, features and backend functionality.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Node.js", "Express", "MongoDB"],
    liveDemo: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-shell section-alt">
      <div className="section-container">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="section-kicker">04 / Projects</p>

            <h2 className="section-title">
              Selected{" "}
              <span className="gradient-text">work & experiments.</span>
            </h2>

            <p className="section-description">
              Sample project structures are included below because actual
              project details have not been provided yet. Replace them with
              your real work.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            Built for future customization
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="project-card glass-card group overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xl">
                  {project.category}
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <h3 className="text-xl font-black text-white">
                    {project.title}
                  </h3>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white backdrop-blur-xl">
                    <Layers3 className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm leading-7 text-[var(--muted)]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-[var(--border)] bg-[var(--glass)] px-3 py-1.5 text-[10px] font-bold text-[var(--muted)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-3">
                  <a
                    href={project.liveDemo}
                    onClick={(event) => {
                      if (project.liveDemo === "#") {
                        event.preventDefault();
                      }
                    }}
                    target={project.liveDemo !== "#" ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 text-xs font-bold text-white transition-all hover:-translate-y-0.5"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </a>

                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-xs font-bold text-[var(--text)] transition-all hover:border-cyan-400/30 hover:text-cyan-400"
                  >
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}