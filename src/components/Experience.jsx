import {
  CalendarDays,
  Code2,
  Database,
  Server,
  Sparkles,
} from "lucide-react";

const experience = [
  {
    period: "Current",
    title: "MERN Stack Developer",
    company: "Professional Experience",
    description:
      "One year of practical development experience focused on building modern web applications across frontend and backend technologies.",
    points: [
      "Frontend development with React.js and Tailwind CSS",
      "Backend development using Node.js and Express.js",
      "REST API development and integration",
      "MongoDB database integration",
      "Responsive and modern web interfaces",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="section-container">
        <div className="mb-14 max-w-3xl">
          <p className="section-kicker">05 / Experience</p>

          <h2 className="section-title">
            Building through{" "}
            <span className="gradient-text">real development.</span>
          </h2>

          <p className="section-description">
            A clean and editable experience timeline based only on the
            professional information currently available.
          </p>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent md:left-1/2 md:-translate-x-1/2" />

          {experience.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="relative mb-12 grid gap-8 md:grid-cols-2 md:gap-16"
            >
              <div className="hidden md:block" />

              <div className="relative">
                <div className="absolute -left-[37px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-4 border-[var(--bg)] bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)] md:-left-[72px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </div>

                <div className="glass-card p-7 sm:p-8">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 text-xs font-bold text-cyan-400">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {item.period}
                    </span>

                    <span className="text-xs text-[var(--muted)]">
                      {item.company}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-[var(--text)]">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="mt-7 space-y-3">
                    {item.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-3 text-sm text-[var(--muted)]"
                      >
                        <Sparkles className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2">
                    <span className="tech-pill">
                      <Code2 className="h-3.5 w-3.5" />
                      React
                    </span>
                    <span className="tech-pill">
                      <Server className="h-3.5 w-3.5" />
                      Node
                    </span>
                    <span className="tech-pill">
                      <Database className="h-3.5 w-3.5" />
                      MongoDB
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--glass)] p-6 text-center">
            <p className="text-sm text-[var(--muted)]">
              <span className="font-bold text-cyan-400">Editable timeline:</span>{" "}
              Add verified companies, roles and dates here whenever you want
              to expand your professional experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}