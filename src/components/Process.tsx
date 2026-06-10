const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We dig into your goals, audience, and competitive landscape. A thorough brief means zero surprises later.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "Information architecture, user flows, and design direction. We align on scope before a single pixel is drawn.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "High-fidelity UI design in Figma with a full component library, responsive variants, and documented interactions.",
  },
  {
    number: "04",
    title: "Develop",
    description:
      "Clean React code, rigorously tested across browsers and devices. Delivered with documentation and handoff notes.",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "We stay on for launch week, monitoring performance and addressing anything that surfaces in the wild.",
  },
];

export default function Process() {
  return (
    <section id="process" className="border-t border-zinc-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="section-label mb-6">04 / How We Work</p>
        <h2 className="heading-serif mb-16 text-[clamp(2.5rem,5vw,4rem)] leading-tight">
          Our process.
        </h2>

        <div className="divide-y divide-zinc-900 border-t border-zinc-900">
          {steps.map((step) => (
            <div
              key={step.number}
              className="grid gap-6 py-10 lg:grid-cols-[120px_1fr] lg:gap-16 lg:py-14"
            >
              <span className="font-serif text-6xl text-olive lg:text-7xl">{step.number}</span>
              <div>
                <h3 className="heading-serif mb-4 text-2xl lg:text-3xl">{step.title}</h3>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-light lg:text-base">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
