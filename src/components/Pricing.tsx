const plans = [
  {
    name: "Starter",
    price: "$99",
    period: "per one-time",
    description: "Great for startups and MVPs that need a polished UI fast.",
    features: [
      "Up to 8 designed screens",
      "Figma source files",
      "Mobile responsive",
      "1 round of revisions",
      "2-week delivery",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$299",
    period: "per one-time",
    description: "For scaling products that need a complete design system and development.",
    features: [
      "Up to 25 screens",
      "Full design system",
      "React frontend build",
      "3 rounds of revisions",
      "4-week delivery",
      "30-day post-launch support",
    ],
    cta: "Most Popular",
    highlighted: true,
    badge: "Best Value",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "per project",
    description: "Complex products, large teams, or long-term retainer arrangements.",
    features: [
      "Unlimited screens",
      "Full-stack development",
      "Dedicated project manager",
      "Unlimited revisions",
      "Flexible timeline",
      "SLA & priority support",
    ],
    cta: "Contact Us",
    highlighted: false,
  },
];

function CheckIcon({ dark }: { dark?: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className={`mt-0.5 shrink-0 ${dark ? "text-black" : "text-lime"}`}
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-zinc-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label mb-6">05 / Investment</p>
          <h2 className="heading-serif mb-6 text-[clamp(2.5rem,5vw,4rem)] leading-tight">
            Transparent pricing.
          </h2>
          <p className="text-sm leading-relaxed text-muted-light lg:text-base">
            No surprises. No hidden fees. Just great work at a fair price.
          </p>
        </div>

        <div className="mt-16 grid gap-px bg-zinc-800 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col p-8 lg:p-10 ${
                plan.highlighted ? "bg-lime text-black" : "bg-black text-white"
              }`}
            >
              {plan.badge && (
                <span className="absolute right-6 top-6 flex items-center gap-1.5 bg-black px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                  {plan.badge}
                </span>
              )}

              <p
                className={`text-[11px] font-bold uppercase tracking-widest2 ${
                  plan.highlighted ? "text-black/70" : "text-muted"
                }`}
              >
                {plan.name}
              </p>

              <div className="mt-6">
                <span className="font-serif text-5xl lg:text-6xl">{plan.price}</span>
                <span
                  className={`ml-2 text-xs ${plan.highlighted ? "text-black/60" : "text-muted"}`}
                >
                  {plan.period}
                </span>
              </div>

              <p
                className={`mt-6 text-sm leading-relaxed ${
                  plan.highlighted ? "text-black/80" : "text-muted-light"
                }`}
              >
                {plan.description}
              </p>

              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <CheckIcon dark={plan.highlighted} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-10 block py-4 text-center text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-90 ${
                  plan.highlighted
                    ? "bg-black text-white"
                    : "border border-white/30 text-white hover:border-white"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
