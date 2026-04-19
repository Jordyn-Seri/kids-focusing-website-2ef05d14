import { createFileRoute, Link } from "@tanstack/react-router";
import { Wave } from "@/components/Wave";
import drMueller from "@/assets/dr-mueller.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Dr. Janet E. Mueller, Psy.D — Kids Focusing" },
      {
        name: "description",
        content:
          "Licensed child and adolescent psychologist with 29 years of experience. Plainview, NY — in-person and telehealth.",
      },
      { property: "og:title", content: "About Dr. Janet E. Mueller, Psy.D" },
      {
        property: "og:description",
        content: "29 years helping children, teens, and families thrive.",
      },
    ],
  }),
  component: AboutPage,
});

const BG = "#FBF8F2";
const SHELL = "#F4DDD2";
const SAND = "#F5EFE4";

const credentials = ["Psy.D", "29 Years in Practice", "APA Member", "Hebrew-Speaking", "Telehealth Available"];

function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section style={{ backgroundColor: BG }} className="relative">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 grid gap-12 md:grid-cols-[auto,1fr] items-center">
          <div className="relative mx-auto md:mx-0">
            <div className="absolute -inset-4 rounded-[2rem] bg-seaglass/40 blur-2xl" aria-hidden />
            <img
              src={drMueller}
              alt="Dr. Janet E. Mueller, Psy.D"
              className="relative h-64 w-64 md:h-80 md:w-80 rounded-[2rem] object-cover shadow-xl ring-4 ring-white"
            />
          </div>
          <div>
            <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-coral">
              Meet Dr. Mueller
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl">A grounded, compassionate guide for your family</h1>
            <p className="mt-5 text-lg text-driftwood/75 leading-relaxed">
              Dr. Janet E. Mueller, Psy.D, has spent nearly three decades helping children, teens, and families find calm, focus, and resilience.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {credentials.map((c) => (
                <span
                  key={c}
                  className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-driftwood ring-1 ring-border"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
        <Wave fill={SAND} />
      </section>

      {/* BIO */}
      <section style={{ backgroundColor: SAND }} className="relative">
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-24 space-y-6 text-driftwood/85 leading-relaxed text-[1.05rem]">
          <p>
            Dr. Janet E. Mueller, Psy.D, is a licensed child and adolescent psychologist with nearly three decades of experience helping children, teens, and families thrive. She received her doctorate in school psychology from Ferkauf Graduate School of Psychology at Yeshiva University (1993) and holds a Post-Doctorate Certificate in Forensic Psychology from St. John's University.
          </p>
          <p>
            Dr. Mueller specializes in anxiety, depression, ADHD, behavioral challenges, mood disorders, trauma, and executive functioning difficulties. She integrates mindfulness techniques into her work to help young clients build focus, emotional regulation, and lasting resilience. She founded <em>Kids Focusing, Inc.</em> — a specialized framework of strategies developed to help children struggling with self-control — after recognizing a growing need among her young clients.
          </p>
          <p>
            Dr. Mueller spent 10 years as a school psychologist with the NYC Board of Education and continues to consult with Long Island schools. She serves as coordinator of the professionally led Resolve Support Groups of Long Island. In addition to her private practice, she serves as a Psychological Evaluator at Veterans Evaluation Services.
          </p>
          <p>
            Dr. Mueller is a member of the American Psychological Association and is fluent in Hebrew. She sees clients in person in Plainview, NY and via telehealth.
          </p>
        </div>
        <Wave fill={SHELL} />
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: SHELL }} className="relative">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-20 text-center">
          <h2 className="text-3xl md:text-4xl">Let's start a conversation</h2>
          <p className="mt-4 text-driftwood/80">
            Every family is different. Reach out and we'll find the right next step together.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block rounded-full bg-coral px-7 py-3.5 text-white font-medium shadow-md hover:opacity-90 transition"
          >
            Schedule a Free Consultation
          </Link>
        </div>
        <Wave fill="#4F4A41" />
      </section>
    </>
  );
}
