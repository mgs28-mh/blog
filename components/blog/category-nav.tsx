import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";

const links = [
  { slug: undefined, label: "Semua", href: "/blog" },
  ...CATEGORIES.map(({ slug, label }) => ({
    slug,
    label,
    href: `/blog/${slug}`,
  })),
];

export default function CategoryNav({ current }: { current?: string }) {
  return (
    <nav aria-label="Kategori artikel" className="mt-6">
      <ul className="flex flex-wrap gap-x-6">
        {links.map((link) => {
          const active = link.slug === current;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center border-b-2 font-bold transition-colors ${
                  active
                    ? "border-accent text-accent"
                    : "border-transparent text-muted hover:text-accent"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
