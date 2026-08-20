import {
  BookOpen,
  GraduationCap,
  MapPin,
  PencilLine,
} from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="section-shell section-alt">
      <div className="section-container">
        <div className="mb-14 max-w-3xl">
          <p className="section-kicker">06 / Education</p>

          <h2 className="section-title">
            Learning is a{" "}
            <span className="gradient-text">continuous process.</span>
          </h2>

          <p className="section-description">
            Education details have intentionally been left editable because
            verified school, college, degree and graduation information was
            not provided.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="glass-card relative overflow-hidden p-8 sm:p-10">
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-purple-500/10 blur-[80px]" />
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-[80px]" />

            <div className="relative grid gap-8 md:grid-cols-[auto_1fr_auto] md:items-start">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/15 to-purple-500/15 text-cyan-400">
                <GraduationCap className="h-8 w-8" />
              </div>

              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-yellow-500">
                  <PencilLine className="h-3.5 w-3.5" />
                  Add your details
                </div>

                <h3 className="text-2xl font-black text-[var(--text)]">
                  Education Details
                </h3>

                <p className="mt-4 leading-7 text-[var(--muted)]">
                  Add your verified school, college, university, degree or
                  other educational background here. This placeholder
                  intentionally avoids inventing academic information.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--glass)] p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
                      <BookOpen className="h-4 w-4" />
                      Qualification
                    </div>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      Replace with your actual qualification.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border)] bg-[var(--glass)] p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
                      <MapPin className="h-4 w-4" />
                      Institution
                    </div>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      Replace with your actual institution.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--glass)] px-4 py-2 text-xs font-bold text-[var(--muted)]">
                Year: —
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}