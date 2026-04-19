import { createFileRoute, Link } from "@tanstack/react-router";
import { Wave } from "@/components/Wave";
import { Baby, Cloud, Target, Leaf, Home, Video } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Kids Focusing | Dr. Janet E. Mueller, Psy.D" },
      {
        name: "description",
        content:
          "Therapy for anxiety, depression, ADHD, mindfulness, and family support. In-person in Plainview, NY and telehealth across New York.",
      },
      { property: "og:title", content: "Services — Kids Focusing" },
      {
        property: "og:description",
        content: "Therapy and support for children, teens, and families.",
      },
    ],
  }),
  component: ServicesPage,
});

const BG = "#FBF8F2";
const SAND = "#F5EFE4";

const services = [
  { icon: Baby, title: "Child & Adolescent Therapy", desc: "Ages toddler through teen — individual and family sessions tailored to each child's stage and needs." },
  { icon: Cloud, title: "Anxiety & Depression", desc: "Evidence-based approaches to help children identify and manage worry and low mood." },
  { icon: Target, title: "ADHD & Executive Functioning (Kids Focusing)", desc: "Practical strategies for planning, organization, focus, and self-control." },
  { icon: Leaf, title: "Mindfulness-Based Therapy", desc: "Techniques to build emotional regulation and present-moment awareness." },
  { icon: Home, title: "Family Therapy", desc: "Partnering with parents to create consistent, supportive home environments." },
  { icon: Video, title: "Telehealth Sessions", desc: "Available for clients across New York — secure, comfortable, and convenient." },
];

function ServicesPage() {
  return (
    <>
      <section style={{ backgroundColor: BG }} className="relative">
        <div className="mx-auto max-w-4xl px-6 py-20 md:py-24 text-center">
          <span className="inline-block rounded-full bg-seaglass/40 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-driftwood">
            Our Services
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl">Care that meets your child where they are</h1>
          <p className="mt-5 text-lg text-driftwood/75">
            A warm, individualized approach for every family — in person in Plainview, NY or via telehealth.
          </p>
        </div>
        <Wave fill={SAND} />
      </section>

      <section style={{ backgroundColor: SAND }} className="relative">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="group rounded-3xl bg-white p-8 ring-1 ring-border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-300"
              >
                <div className="flex items-start gap-5">
                  <div className="shrink-0 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-shellpink/40 text-coral group-hover:bg-coral group-hover:text-white transition">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl">{title}</h2>
                    <p className="mt-2 text-sm text-driftwood/75 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-sm text-driftwood/65 italic">
            Dr. Mueller does not accept insurance. Private pay only.
          </p>

          <div className="mt-10 text-center">
            <Link
              to="/contact"
              className="inline-block rounded-full bg-coral px-7 py-3.5 text-white font-medium shadow-md hover:opacity-90 transition"
            >
              Schedule a Free Consultation
            </Link>
          </div>
        </div>
        <Wave fill="#4F4A41" />
      </section>
    </>
  );
}
