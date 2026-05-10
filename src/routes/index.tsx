import { createFileRoute, Link } from "@tanstack/react-router";
import { Wave } from "@/components/Wave";
import { Brain, Sparkles, HeartHandshake, Users, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kids Focusing — Child & Adolescent Psychology in Plainview, NY" },
      {
        name: "description",
        content:
          "Dr. Janet E. Mueller, Psy.D — 29 years helping children and families with anxiety, ADHD, mindfulness, and family support. In-person & telehealth.",
      },
      { property: "og:title", content: "Kids Focusing — Helping children find their footing" },
      {
        property: "og:description",
        content: "Child & adolescent psychology in Plainview, NY. In-person & telehealth.",
      },
    ],
  }),
  component: HomePage,
});

const SEAGLASS = "#A1C6C1";
const SANDSTONE_BG = "#F5EFE4";
const BG = "#FBF8F2";

const specialties = [
  { icon: Brain, title: "Anxiety", desc: "Gentle, evidence-based tools to ease worry and build confidence.", tone: "bg-seaglass/30" },
  { icon: Sparkles, title: "ADHD & Executive Functioning", desc: "Practical strategies for focus, planning and self-control.", tone: "bg-sandstone/60" },
  { icon: HeartHandshake, title: "Mindfulness", desc: "Present-moment skills that grow lasting emotional regulation.", tone: "bg-shellpink/40" },
  { icon: Users, title: "Family Support", desc: "Partnering with parents to create steady, supportive homes.", tone: "bg-seaglass/30" },
];

const testimonials = [
  {
    quote:
      "Dr. Mueller was wonderful in helping my daughter with her anxiety. She gave us useful tips to try and she's a much happier and less anxious child. I'm very glad that she was able to get my daughter to stay in her room and sleep through the night. Dr. Mueller truly cares about her patients and their families.",
    by: "— Parent of patient",
  },
  {
    quote:
      "Dr. Mueller has been seeing my son for over ten years. She has done a wonderful job with him. My son has learned, and uses, all the methods Dr. Mueller has taught him to get through stressful times.",
    by: "— Parent of patient",
  },
  {
    quote:
      "Dr. Mueller is an absolute pleasure to deal with. She went out of her way to help me, very kind & caring. I highly recommend!",
    by: "— Parent of patient",
  },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ backgroundColor: BG }}>
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse at 20% 10%, rgba(161,198,193,0.45), transparent 55%), radial-gradient(ellipse at 85% 30%, rgba(226,180,161,0.35), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-32 md:pt-28 md:pb-40 text-center">
          <span className="inline-block rounded-full bg-white/70 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-driftwood/70 ring-1 ring-border">
            Plainview, NY · In-Person & Telehealth
          </span>
          <h1 className="mt-6 font-display text-4xl md:text-6xl leading-[1.1] text-driftwood max-w-3xl mx-auto">
            Helping Children and Families Find Their Footing
          </h1>
          <p className="mt-6 text-lg md:text-xl text-driftwood/75 max-w-2xl mx-auto">
            Child &amp; Adolescent Psychology with Dr. Janet E. Mueller, Psy.D
            <br />
            Nearly three decades of warm, grounded care.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="rounded-full bg-coral px-7 py-3.5 text-white font-medium shadow-lg shadow-coral/20 hover:opacity-90 transition"
            >
              Schedule a Free Consultation
            </Link>
            <Link
              to="/services"
              className="rounded-full bg-white/80 px-7 py-3.5 text-driftwood font-medium ring-1 ring-border hover:bg-white transition"
            >
              Explore Services
            </Link>
          </div>
        </div>
        <Wave fill={SANDSTONE_BG} />
      </section>

      {/* SPECIALTIES */}
      <section style={{ backgroundColor: SANDSTONE_BG }} className="relative">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl">A practice rooted in calm and care</h2>
            <p className="mt-4 text-driftwood/75">
              Specialized support for the challenges children and teens face today.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {specialties.map(({ icon: Icon, title, desc, tone }) => (
              <div
                key={title}
                className={`rounded-3xl p-7 ${tone} ring-1 ring-white/40 transition hover:-translate-y-1 hover:shadow-lg duration-300`}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70 text-coral">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl">{title}</h3>
                <p className="mt-2 text-sm text-driftwood/75 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
        <Wave fill={BG} />
      </section>

      {/* TESTIMONIALS */}
      <section style={{ backgroundColor: BG }} className="relative">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl">Words from families</h2>
          </div>
          <Testimonials />
        </div>
        <Wave fill={SEAGLASS} />
      </section>

      {/* CLOSING CTA */}
      <section style={{ backgroundColor: SEAGLASS }} className="relative">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-28 text-center">
          <h2 className="text-3xl md:text-5xl text-driftwood">Ready to take the first step?</h2>
          <p className="mt-5 text-driftwood/80 max-w-xl mx-auto">
            Reach out for a free, no-pressure consultation. We'll find time to talk about what your family needs.
          </p>
          <Link
            to="/contact"
            className="mt-9 inline-block rounded-full bg-coral px-8 py-4 text-white font-medium shadow-lg shadow-driftwood/10 hover:opacity-90 transition"
          >
            Schedule a Free Consultation
          </Link>
        </div>
        <Wave fill="#4F4A41" />
      </section>
    </>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  return (
    <div className="relative">
      <div className="rounded-3xl bg-white shadow-sm ring-1 ring-border p-8 md:p-12 text-center">
        <Quote className="mx-auto text-coral" size={32} />
        <p className="mt-6 font-display text-xl md:text-2xl leading-relaxed text-driftwood/90">
          "{t.quote}"
        </p>
        <p className="mt-6 text-sm tracking-wide text-driftwood/60">{t.by}</p>
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          onClick={() => setI((p) => (p - 1 + testimonials.length) % testimonials.length)}
          className="h-10 w-10 rounded-full bg-white ring-1 ring-border text-driftwood hover:bg-sandstone/40 transition flex items-center justify-center"
          aria-label="Previous"
        >
          <ChevronLeft size={18} />
        </button>
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Show testimonial ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${idx === i ? "w-8 bg-coral" : "w-2.5 bg-driftwood/20"}`}
          />
        ))}
        <button
          onClick={() => setI((p) => (p + 1) % testimonials.length)}
          className="h-10 w-10 rounded-full bg-white ring-1 ring-border text-driftwood hover:bg-sandstone/40 transition flex items-center justify-center"
          aria-label="Next"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
