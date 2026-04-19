import { createFileRoute } from "@tanstack/react-router";
import { Wave } from "@/components/Wave";
import { MapPin, Phone, Mail, Video } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Kids Focusing | Dr. Janet E. Mueller, Psy.D" },
      {
        name: "description",
        content:
          "Contact Dr. Janet Mueller in Plainview, NY. 516-822-6212 · jmuellerpsyd@gmail.com. In-person and telehealth available.",
      },
      { property: "og:title", content: "Contact Kids Focusing" },
      {
        property: "og:description",
        content: "Reach out to schedule a free consultation.",
      },
    ],
  }),
  component: ContactPage,
});

const BG = "#FBF8F2";
const SAND = "#F5EFE4";

function ContactPage() {
  return (
    <>
      <section style={{ backgroundColor: BG }} className="relative">
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-24 text-center">
          <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-coral">
            Get in Touch
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl">We'd love to hear from you</h1>
          <p className="mt-5 text-lg text-driftwood/75">
            Send a message and Dr. Mueller will respond personally — usually within one business day.
          </p>
        </div>
        <Wave fill={SAND} />
      </section>

      <section style={{ backgroundColor: SAND }} className="relative">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 grid gap-10 lg:grid-cols-[1.2fr,1fr]">
          <ContactForm />

          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-7 ring-1 ring-border">
              <h3 className="text-xl mb-5">Practice Information</h3>
              <ul className="space-y-4 text-sm text-driftwood/85">
                <li className="flex gap-3"><MapPin size={18} className="text-coral mt-0.5 shrink-0" /><span>135 Grace Street<br/>Plainview, NY 11803</span></li>
                <li className="flex gap-3"><Phone size={18} className="text-coral mt-0.5 shrink-0" /><a href="tel:5168226212" className="hover:text-coral">516-822-6212</a></li>
                <li className="flex gap-3"><Mail size={18} className="text-coral mt-0.5 shrink-0" /><a href="mailto:jmuellerpsyd@gmail.com" className="hover:text-coral break-all">jmuellerpsyd@gmail.com</a></li>
                <li className="flex gap-3"><Video size={18} className="text-coral mt-0.5 shrink-0" /><span>In-person & Telehealth available</span></li>
              </ul>
              <p className="mt-6 text-xs text-driftwood/60 italic border-t border-border pt-4">
                Dr. Mueller does not accept insurance. Private pay only.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl ring-1 ring-border shadow-sm">
              <iframe
                title="Plainview, NY office location"
                src="https://www.google.com/maps?q=135+Grace+Street,+Plainview,+NY+11803&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
        <Wave fill="#4F4A41" />
      </section>
    </>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent("New inquiry from Kids Focusing website");
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:jmuellerpsyd@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-7 md:p-9 ring-1 ring-border shadow-sm space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Phone" name="phone" type="tel" />
      </div>
      <Field label="Email" name="email" type="email" required />
      <div>
        <label className="block text-sm text-driftwood/80 mb-1.5">Message</label>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full rounded-xl border border-input bg-background px-4 py-3 text-driftwood outline-none focus:ring-2 focus:ring-coral/40 focus:border-coral transition"
          placeholder="Tell us a bit about what's going on…"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-coral px-7 py-3.5 text-white font-medium shadow-md hover:opacity-90 transition"
      >
        Send Message
      </button>
      {sent && (
        <p className="text-sm text-seaglass-foreground text-center text-driftwood/70">
          Your email client should open. If not, write us directly at jmuellerpsyd@gmail.com.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm text-driftwood/80 mb-1.5">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-driftwood outline-none focus:ring-2 focus:ring-coral/40 focus:border-coral transition"
      />
    </div>
  );
}
