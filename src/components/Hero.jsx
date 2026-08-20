import {
  ArrowDown,
  ArrowRight,
  Code2,
  Database,
  Server,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    value: "1+",
    label: "Year Experience",
    icon: Sparkles,
  },
  {
    value: "10+",
    label: "Technologies",
    icon: Code2,
  },
  {
    value: "Full",
    label: "Stack Development",
    icon: Server,
  },
];

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-10"
    >
      <div className="hero-grid absolute inset-0 opacity-30" />

      <div className="absolute left-[5%] top-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />
      <div className="absolute right-[5%] top-40 h-96 w-96 rounded-full bg-purple-600/15 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-600/10 blur-[110px]" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="animate-fade-up">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm font-medium text-cyan-400 backdrop-blur-xl">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            Available for Web Development
          </div>

          <p className="mb-3 text-lg font-medium text-[var(--muted)]">
            Hi, I'm
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
            <span className="text-[var(--text)]">SUMIT</span>
            <br />
            <span className="gradient-text">MERN Stack</span>
            <br />
            <span className="text-[var(--text)]">Developer.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            Building modern, scalable and immersive digital experiences with
            clean architecture, responsive interfaces and powerful full-stack
            technologies.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={scrollToProjects}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-6 py-3.5 font-bold text-white shadow-[0_15px_50px_rgba(59,130,246,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(139,92,246,0.35)]"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--glass)] px-6 py-3.5 font-bold text-[var(--text)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/5"
            >
              Hire Me
            </button>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-3 divide-x divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--glass)] p-5 backdrop-blur-xl">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="px-3 first:pl-0 last:pr-0">
                <div className="mb-2 flex items-center gap-2">
                  <Icon className="h-4 w-4 text-cyan-400" />
                  <span className="text-xl font-black text-[var(--text)] sm:text-2xl">
                    {value}
                  </span>
                </div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted)] sm:text-xs">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[480px] animate-float">
          <div className="absolute inset-0 scale-75 rounded-full bg-gradient-to-r from-cyan-400/20 via-blue-500/20 to-purple-600/30 blur-[80px]" />

          <div className="absolute -inset-5 animate-spin-slow rounded-full border border-cyan-400/10" />
          <div className="absolute -inset-12 animate-spin-slow rounded-full border border-purple-500/10 [animation-direction:reverse] [animation-duration:20s]" />

          <div className="relative aspect-square rounded-[3rem] border border-[var(--border)] bg-[var(--glass)] p-3 shadow-2xl backdrop-blur-2xl">
            <div className="absolute -right-4 top-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.15)] backdrop-blur-xl">
              <Code2 className="h-5 w-5" />
            </div>

            <div className="absolute -left-5 bottom-24 flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-400/10 text-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.15)] backdrop-blur-xl">
              <Database className="h-5 w-5" />
            </div>

            <div className="absolute -bottom-3 right-16 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 text-blue-400 backdrop-blur-xl">
              <Server className="h-5 w-5" />
            </div>

            <div className="relative h-full w-full overflow-hidden rounded-[2.5rem]">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-cyan-400/10" />

              <img
                src="/profile.png"
                alt="Sumit - MERN Stack Developer"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-white/10" />
            </div>
          </div>

          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-[var(--border)] bg-[var(--glass)] px-5 py-3 text-sm font-semibold text-[var(--text)] shadow-xl backdrop-blur-xl">
            <span className="text-cyan-400">●</span> MERN Stack Developer
          </div>
        </div>
      </div>

      <button
        onClick={() =>
          document.getElementById("about")?.scrollIntoView({
            behavior: "smooth",
          })
        }
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--muted)] transition-colors hover:text-cyan-400 md:flex"
        aria-label="Scroll to about"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">
          Explore
        </span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
}