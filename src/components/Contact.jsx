import { useState } from "react";
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // This is frontend-only for now.
    // Connect this handler to your backend/API/email service later.
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setForm(initialForm);
    }, 4000);
  };

  return (
    <section id="contact" className="section-shell section-alt">
      <div className="section-container">
        <div className="mb-14 max-w-3xl">
          <p className="section-kicker">08 / Contact</p>

          <h2 className="section-title">
            Let's create something{" "}
            <span className="gradient-text">worth remembering.</span>
          </h2>

          <p className="section-description">
            Open to web development opportunities and interesting projects.
            Have an idea? Let's talk about it.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="glass-card relative overflow-hidden p-7 sm:p-9">
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-[80px]" />

            <div className="relative">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/15 to-purple-500/15 text-cyan-400">
                <Sparkles className="h-7 w-7" />
              </div>

              <h3 className="text-2xl font-black text-[var(--text)]">
                Contact Details
              </h3>

              <p className="mt-4 leading-7 text-[var(--muted)]">
                The fastest way to get in touch is through email or phone.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="mailto:jashangoriya7@gmail.com"
                  className="contact-item"
                >
                  <span className="contact-icon">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>
                    <small>Email</small>
                    <strong>jashangoriya7@gmail.com</strong>
                  </span>
                </a>

                <a href="tel:8307386814" className="contact-item">
                  <span className="contact-icon">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <small>Phone</small>
                    <strong>8307386814</strong>
                  </span>
                </a>

                <div className="contact-item">
                  <span className="contact-icon">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <small>Location</small>
                    <strong>Devigarh, Kaithal, Haryana, India</strong>
                  </span>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-cyan-400">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
                  Currently available
                </div>

                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  Open to web development opportunities and interesting
                  projects.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-card p-7 sm:p-9"
          >
            {submitted && (
              <div
                className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4 text-sm text-emerald-500"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <span>
                  Your message form was submitted locally. Connect this form
                  to a backend/email service to actually send messages.
                </span>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  minLength={2}
                  className="form-input"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="form-label">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="What would you like to build?"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                minLength={10}
                rows={7}
                className="form-input resize-none"
                placeholder="Tell me a little about your project..."
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-6 py-4 font-bold text-white shadow-[0_15px_40px_rgba(59,130,246,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(139,92,246,0.3)]"
            >
              Send Message
              <Send className="h-4 w-4" />
            </button>

            <p className="mt-4 text-center text-[11px] leading-5 text-[var(--muted)]">
              Frontend form only. Connect your backend/API/email provider in
              <code className="mx-1 rounded bg-[var(--border)] px-1 py-0.5">
                handleSubmit()
              </code>
              when ready.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}