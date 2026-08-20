import {
  Braces,
  Code2,
  Database,
  FileCode2,
  Globe,
  Layers3,
  Server,
  Terminal,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend",
    icon: MonitorIcon,
    skills: [
      {
        name: "HTML",
        level: "Strong",
        description: "Semantic and accessible web structure.",
        icon: Globe,
      },
      {
        name: "CSS",
        level: "Strong",
        description: "Responsive layouts and visual styling.",
        icon: Layers3,
      },
      {
        name: "Tailwind CSS",
        level: "Strong",
        description: "Utility-first modern interface development.",
        icon: Code2,
      },
      {
        name: "JavaScript",
        level: "Strong",
        description: "Modern JavaScript and application logic.",
        icon: Braces,
      },
      {
        name: "React.js",
        level: "Advanced",
        description: "Component-based interactive applications.",
        icon: FileCode2,
      },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      {
        name: "Node.js",
        level: "Comfortable",
        description: "JavaScript runtime for backend development.",
        icon: Terminal,
      },
      {
        name: "Express.js",
        level: "Comfortable",
        description: "REST API and server-side application development.",
        icon: Server,
      },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      {
        name: "MongoDB",
        level: "Comfortable",
        description: "NoSQL database integration and data handling.",
        icon: Database,
      },
    ],
  },
];

function MonitorIcon(props) {
  return <Globe {...props} />;
}

const levelWidth = {
  Strong: "w-[75%]",
  Advanced: "w-[85%]",
  Comfortable: "w-[60%]",
  Learning: "w-[45%]",
};

export default function Skills() {
  return (
    <section id="skills" className="section-shell section-alt">
      <div className="section-container">
        <div className="mb-14 max-w-3xl">
          <p className="section-kicker">02 / Skills</p>

          <h2 className="section-title">
            Tools that turn{" "}
            <span className="gradient-text">ideas into reality.</span>
          </h2>

          <p className="section-description">
            A practical technology stack covering modern frontend development,
            backend APIs and database integration.
          </p>
        </div>

        <div className="space-y-10">
          {skillGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <div key={group.title}>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--glass)] text-cyan-400">
                    <GroupIcon className="h-5 w-5" />
                  </div>

                  <h3 className="text-xl font-black text-[var(--text)]">
                    {group.title}
                  </h3>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {group.skills.map((skill) => {
                    const Icon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className="glass-card group p-5 transition-all duration-500 hover:-translate-y-1 hover:border-cyan-400/30"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/10 to-purple-500/10 text-cyan-400">
                            <Icon className="h-5 w-5" />
                          </div>

                          <span className="rounded-full border border-[var(--border)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
                            {skill.level}
                          </span>
                        </div>

                        <h4 className="mt-5 font-bold text-[var(--text)]">
                          {skill.name}
                        </h4>

                        <p className="mt-2 min-h-[42px] text-xs leading-6 text-[var(--muted)]">
                          {skill.description}
                        </p>

                        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 ${levelWidth[skill.level]}`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-cyan-400/10 bg-gradient-to-r from-cyan-400/5 via-blue-500/5 to-purple-500/5 p-5 text-center">
          <p className="text-sm text-[var(--muted)]">
            <span className="font-bold text-cyan-400">Tools & Development:</span>{" "}
            VS Code, REST APIs, responsive development, component architecture
            and modern JavaScript workflows.
          </p>
        </div>
      </div>
    </section>
  );
}