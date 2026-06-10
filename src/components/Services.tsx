const services = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    ),
    title: "UI/UX Design",
    description:
      "End-to-end interface design — wireframes, high-fidelity mockups, and interactive prototypes that delight users and drive conversions.",
    tags: ["Figma", "Prototyping", "User Research"],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 6l-2 4h12l-2-4M6 10v8h12v-8" />
        <path d="M9 14h6" />
      </svg>
    ),
    title: "Frontend Development",
    description:
      "Pixel-perfect React applications built with modern stacks. Fast, accessible, and maintainable code that scales with your product.",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
    title: "Design Systems",
    description:
      "Comprehensive component libraries and design tokens that unify your brand across every touchpoint, at any team size.",
    tags: ["Storybook", "Tokens", "Documentation"],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
    title: "Mobile Design",
    description:
      "Native-quality mobile experiences for iOS and Android. Designed with platform conventions in mind and tested on real devices.",
    tags: ["iOS", "Android", "Responsive"],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 3v18h18" />
        <path d="M7 16l4-6 4 4 5-8" />
      </svg>
    ),
    title: "Dashboard & Data",
    description:
      "Complex data visualizations turned into clear, actionable interfaces. Analytics dashboards that surface insight, not noise.",
    tags: ["Recharts", "D3", "Analytics"],
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Web Animation",
    description:
      "Motion design that breathes life into your product — scroll-triggered effects, micro-interactions, and cinematic page transitions.",
    tags: ["Framer Motion", "GSAP", "CSS"],
  },
];

export default function Services() {
  return (
    <section id="services" className="border-t border-zinc-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="section-label mb-6">02 / What We Do</p>
            <h2 className="heading-serif text-[clamp(2.5rem,5vw,4rem)] leading-tight">
              Services that <em className="font-serif italic text-lime">move</em> products.
            </h2>
          </div>
          <p className="max-w-md self-end text-sm leading-relaxed text-muted-light lg:text-base">
            From concept to launch, we handle every layer of the digital product stack with precision and purpose.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="-ml-px -mt-px flex flex-col border border-zinc-900 p-8 lg:p-10"
            >
              <div className="mb-6 flex h-10 w-10 items-center justify-center border border-zinc-800 text-lime">
                {service.icon}
              </div>
              <h3 className="heading-serif mb-4 text-2xl lg:text-[28px]">{service.title}</h3>
              <p className="mb-8 flex-1 text-sm leading-relaxed text-muted-light">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span key={tag} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
