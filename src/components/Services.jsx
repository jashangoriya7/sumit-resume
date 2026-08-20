import {
  ArrowUpRight,
  Gauge,
  Globe2,
  Layers3,
  MonitorSmartphone,
  Server,
  Settings2,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: MonitorSmartphone,
    title: "Frontend Development",
    description:
      "Modern React interfaces with responsive layouts, reusable components and polished interactions.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Practical Node.js and Express.js applications with clean server-side structure.",
  },
  {
    icon: Layers3,
    title: "Full Stack Development",
    description:
      "Complete web applications connecting frontend interfaces, APIs and databases.",
  },
  {
    icon: Globe2,
    title: "Responsive Web Design",
    description:
      "Interfaces designed to work smoothly across phones, tablets and desktop screens.",
  },
  {
    icon: Settings2,
    title: "REST API Development",
    description:
      "Structured REST APIs for connecting web applications with backend services.",
  },
  {
    icon: Sparkles,
    title: "Database Integration",
    description:
      "MongoDB integration for storing and working with application data.",
  },
  {
    icon: Layers3,
    title: "UI Development",
    description:
      "Premium user interfaces with modern spacing, typography, gradients and interaction design.",
  },
  {
    icon: Gauge,
    title: "Website Optimization",
    description:
      "Improving frontend structure, responsiveness and overall user experience.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-shell">
      <div className="section-container">
        <div className="mb-14 max-w-3xl">
          <p className="section-kicker">03 / Services</p>

          <h2 className="section-title">
            What I can{" "}
            <span className="gradient-text">build for you.</span>
          </h2>

          <p className="section-description">
            From individual interfaces to complete full-stack applications,
            these are the areas where I can contribute.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="service-card glass-card group relative overflow-hidden p-6"
            >
              <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-cyan-400/5 blur-3xl transition-all duration-500 group-hover:bg-cyan-400/15" />

              <div className="relative">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--glass)] text-cyan-400 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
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

                <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                  Explore
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}