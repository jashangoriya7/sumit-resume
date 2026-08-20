import {
  ArrowUpRight,
  Braces,
  Database,
  Layers3,
  MonitorSmartphone,
  Terminal,
} from "lucide-react";

const expertise = [
  {
    icon: MonitorSmartphone,
    title: "Frontend Development",
    description:
      "Responsive and immersive interfaces built with modern React and Tailwind CSS.",
  },
  {
    icon: Terminal,
    title: "Backend Development",
    description:
      "Structured server-side applications and REST APIs using Node.js and Express.",
  },
  {
    icon: Database,
    title: "Database Integration",
    description:
      "MongoDB-based data models and integrations designed for practical applications.",
  },
  {
    icon: Layers3,
    title: "Full-Stack Architecture",
    description:
      "Connecting polished interfaces with reliable backend systems and databases.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-shell">
      <div className="section-container">
        <div className="mb-16 max-w-3xl">
          <p className="section-kicker">01 / About</p>

          <h2 className="section-title">
            Turning ideas into{" "}
            <span className="gradient-text">digital experiences.</span>
          </h2>

          <p className="section-description">
            I'm Sumit, a MERN Stack Developer focused on building modern,
            responsive and maintainable web applications. I enjoy working
            across the frontend and backend to turn concepts into functional
            digital products.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="glass-card relative overflow-hidden p-7 sm:p-9">
            <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />

            <div className="relative">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/15 to-purple-500/15 text-cyan-400">
                <Braces className="h-7 w-7" />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
                Who I Am
              </p>

              <h3 className="text-2xl font-black text-[var(--text)]">
                Developer mindset.
              </h3>

              <p className="mt-5 leading-8 text-[var(--muted)]">
                My approach combines clean code, thoughtful UI design,
                responsive layouts and practical backend architecture. I care
                about creating interfaces that feel great to use while keeping
                the underlying code organized and scalable.
              </p>

              <button
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="mt-8 inline-flex items-center gap-2 font-bold text-cyan-400 transition-all hover:gap-3"
              >
                Let's Build Something Great
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {expertise.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className="glass-card group p-6 transition-all duration-500 hover:-translate-y-1 hover:border-cyan-400/30"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--glass)] text-cyan-400 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="text-xs font-bold text-[var(--muted)]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[var(--text)]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}