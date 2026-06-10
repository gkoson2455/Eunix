import Image from "next/image";

const stats = [
  { value: "120+", label: "Projects Delivered" },
  { value: "8", label: "Years of Craft" },
  { value: "40+", label: "Happy Clients" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-16 lg:pt-[72px]">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1920&q=80"
          alt=""
          fill
          priority
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 25%)",
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl flex-col justify-between px-6 pb-16 pt-20 lg:px-10 lg:pb-20 lg:pt-28">
        <div className="max-w-4xl">
          <p className="section-label mb-8 flex items-center gap-2">
            <span className="text-lime">✦</span>
            Digital Design Studio — Est. 2018
          </p>

          <h1 className="heading-serif text-[clamp(3rem,8vw,5.5rem)] leading-[1.05] tracking-tight">
            We craft
            <br />
            <em className="font-serif italic text-lime">digital</em>
            <br />
            experiences.
          </h1>

          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-lime px-8 py-4 text-xs font-bold uppercase tracking-wider text-black transition-opacity hover:opacity-90"
            >
              Start a Project →
            </a>
            <a
              href="#work"
              className="border border-white/30 px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-white"
            >
              View Our Work
            </a>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-zinc-800/60 pt-10 lg:grid-cols-4 lg:gap-12 lg:pt-12">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-4xl text-white lg:text-5xl">{stat.value}</p>
              <p className="mt-2 text-[10px] font-medium uppercase tracking-widest2 text-muted-light">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
