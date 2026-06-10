const socialLinks = ["Twitter", "Dribbble", "LinkedIn", "GitHub"];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-10">
        <a href="#" className="font-serif text-xl text-white">
          EuniX.
        </a>

        <p className="text-xs text-muted">© 2024 EuniX Studio. All rights reserved.</p>

        <div className="flex gap-6">
          {socialLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs text-muted transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
