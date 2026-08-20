import { MessageSquareQuote, Sparkles } from "lucide-react";

// Add real testimonials here when they become available.
// Do not add fabricated testimonials.
const testimonials = [];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-shell">
      <div className="section-container">
        <div className="mb-14 max-w-3xl">
          <p className="section-kicker">07 / Testimonials</p>

          <h2 className="section-title">
            What people{" "}
            <span className="gradient-text">say about the work.</span>
          </h2>

          <p className="section-description">
            This section is ready for genuine client, colleague or
            collaborator feedback.
          </p>
        </div>

        {testimonials.length === 0 ? (
          <div className="mx-auto max-w-3xl rounded-3xl border border-dashed border-[var(--border)] bg-[var(--glass)] p-10 text-center backdrop-blur-xl sm:p-16">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/10 to-purple-500/10 text-cyan-400">
              <MessageSquareQuote className="h-8 w-8" />
            </div>

            <h3 className="mt-7 text-2xl font-black text-[var(--text)]">
              Client testimonials will appear here.
            </h3>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-[var(--muted)]">
              Real testimonials can be added to the{" "}
              <code className="rounded bg-[var(--border)] px-1.5 py-1 text-cyan-400">
                testimonials
              </code>{" "}
              array inside this component.
            </p>

            <div className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
              <Sparkles className="h-4 w-4" />
              Ready for real feedback
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="glass-card p-7"
              >
                <MessageSquareQuote className="h-8 w-8 text-cyan-400" />

                <p className="mt-6 leading-8 text-[var(--muted)]">
                  "{testimonial.message}"
                </p>

                <div className="mt-7">
                  <p className="font-bold text-[var(--text)]">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {testimonial.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}