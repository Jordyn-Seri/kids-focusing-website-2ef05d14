import { createFileRoute } from "@tanstack/react-router";
import { Wave } from "@/components/Wave";
import { MapPin, Phone, Mail, Video } from "lucide-react";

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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
          <h1 className="mt-5 text-4xl md:text-5xl">I'd love to hear from you</h1>
          <p className="mt-5 text-lg text-driftwood/75">
            Call or email Dr. Mueller to schedule your free consultation
          </p>
        </div>
        <Wave fill={SAND} />
      </section>

      <section style={{ backgroundColor: SAND }} className="relative">
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-24 space-y-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <a
              href="tel:5168226212"
              className="group rounded-3xl bg-white p-7 ring-1 ring-border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition text-center"
            >
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-coral/10 text-coral">
                <Phone size={24} />
              </div>
              <h3 className="mt-4 text-lg">Call</h3>
              <p className="mt-1 font-display text-2xl text-driftwood group-hover:text-coral transition">516-822-6212</p>
            </a>
            <a
              href="mailto:jmuellerpsyd@gmail.com"
              className="group rounded-3xl bg-white p-7 ring-1 ring-border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition text-center"
            >
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-coral/10 text-coral">
                <Mail size={24} />
              </div>
              <h3 className="mt-4 text-lg">Email</h3>
              <p className="mt-1 font-display text-xl text-driftwood group-hover:text-coral transition break-all">jmuellerpsyd@gmail.com</p>
            </a>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-7 ring-1 ring-border">
              <h3 className="text-xl mb-5">Practice Information</h3>
              <ul className="space-y-4 text-sm text-driftwood/85">
                <li className="flex gap-3"><MapPin size={18} className="text-coral mt-0.5 shrink-0" /><span>135 Grace Street<br/>Plainview, NY 11803</span></li>
                <li className="flex gap-3"><Phone size={18} className="text-coral mt-0.5 shrink-0" /><a href="tel:5168226212" className="hover:text-coral">516-822-6212</a></li>
                <li className="flex gap-3"><Mail size={18} className="text-coral mt-0.5 shrink-0" /><a href="mailto:jmuellerpsyd@gmail.com" className="hover:text-coral break-all">jmuellerpsyd@gmail.com</a></li>
                <li className="flex gap-3"><Video size={18} className="text-coral mt-0.5 shrink-0" /><span>In-person & Telehealth</span></li>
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
