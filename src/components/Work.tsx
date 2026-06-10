import Image from "next/image";

const projects = [
  {
    title: "Vanta Finance",
    meta: "Dashboard · Design System · 2024",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
  },
  {
    title: "Bloom Health",
    meta: "Mobile App · UI/UX · 2024",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80",
  },
  {
    title: "Noma Architecture",
    meta: "Website · Branding · 2023",
    image: "https://images.unsplash.com/photo-1511818965862-d3d040cb3604?w=900&q=80",
  },
  {
    title: "Pulse Commerce",
    meta: "E-commerce · Frontend · 2023",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80",
  },
];

export default function Work() {
  return (
    <section id="work" className="border-t border-zinc-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="section-label mb-6">03 / Selected Work</p>
        <h2 className="heading-serif mb-16 text-[clamp(2.5rem,5vw,4rem)] leading-tight">
          Recent projects.
        </h2>

        <div className="grid gap-px bg-zinc-900 sm:grid-cols-2">
          {projects.map((project, i) => (
            <a
              key={project.title}
              href="#"
              className="group relative aspect-[4/3] overflow-hidden bg-black sm:aspect-auto sm:min-h-[380px]"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="heading-serif text-2xl lg:text-3xl">{project.title}</h3>
                <p className="mt-2 text-xs uppercase tracking-wider text-muted-light">{project.meta}</p>
              </div>
              {i === projects.length - 1 && (
                <div className="absolute bottom-8 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-lime text-black transition-transform group-hover:scale-110">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </div>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
