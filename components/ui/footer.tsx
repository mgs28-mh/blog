import Link from "next/link";
import { PORTFOLIO_URL, SOCIAL_LINKS } from "@/lib/social";

const linkClass =
  "inline-flex min-h-11 items-center text-muted transition-colors hover:text-ink active:text-accent";

// Kategori tidak diulang di sini karena sudah ada di navbar.
const links = [
  { href: "/blog", label: "Indeks" },
  { href: "/cari", label: "Cari" },
  { href: "/about", label: "Profil" },
];

export default function Footer() {
  return (
    <footer className="grid-lines grid-fade-start border-t border-line bg-raised text-ink">
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-8 md:pt-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Link
            href="/"
            className="font-display text-4xl md:text-5xl font-bold leading-none tracking-tight"
          >
            kata<span className="text-accent">.</span>komunika
          </Link>
          <nav aria-label="Navigasi footer">
            <ul className="flex flex-wrap gap-x-6 lg:-mb-2">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Portofolio
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 md:mt-12">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Kata Komunika
          </p>
          <ul className="-mx-3 flex">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`${linkClass} min-w-11 justify-center`}
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
