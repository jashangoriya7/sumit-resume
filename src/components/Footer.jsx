import {
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

const footerLinks = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Services", "services"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Contact", "contact"],
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)]">
      <div className="absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-purple-500/10 blur-[100px]" />

      <div className="section-container relative py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_0.8fr]">
          <div>
            <button
              onClick={() => scrollTo("home")}
              className="flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 text-white shadow-lg">
                <Sparkles className="h-5 w-5" />
              </span>

              <span className="text-xl font-black">
                <span className="gradient-text">SUMIT</span>.dev
              </span>
            </button>

            <p className="mt-6 max-w-md text-sm leading-7 text-[var(--muted)]">
              MERN Stack Developer focused on modern, responsive and
              maintainable web applications.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[var(--text)]">Navigation</h3>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {footerLinks.map(([label, id]) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-left text-sm text-[var(--muted)] transition-colors hover:text-cyan-400"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[var(--text)]">Contact</h3>

            <div className="mt-5 space-y-4 text-sm text-[var(--muted)]">
              <a
                href="mailto:jashangoriya7@gmail.com"
                className="flex items-start gap-3 transition-colors hover:text-cyan-400"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>jashangoriya7@gmail.com</span>
              </a>

              <a
                href="tel:8307386814"
                className="flex items-start gap-3 transition-colors hover:text-cyan-400"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>8307386814</span>
              </a>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>Devigarh, Kaithal, Haryana, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-5 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--muted)]">
            © 2026 Sumit. All rights reserved.
          </p>

          <button
            onClick={() => scrollTo("home")}
            className="group inline-flex items-center gap-2 text-xs font-bold text-[var(--muted)] transition-colors hover:text-cyan-400"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] transition-all group-hover:border-cyan-400/30">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}