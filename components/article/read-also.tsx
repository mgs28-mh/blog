import Link from "next/link";
import { Article } from "@/lib/api";

/** Tautan ke artikel lain, disisipkan di tengah isi artikel. */
export default function ReadAlso({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <aside
      aria-labelledby="baca-juga"
      className="my-8 border-y border-line py-5 sm:my-10"
    >
      <p id="baca-juga" className="font-bold text-ink">
        Baca juga
      </p>
      <ul className="mt-1">
        {articles.map(({ sys, slug, title }) => (
          <li key={sys.id}>
            <Link
              href={`/blog/${slug}`}
              className="flex min-h-11 items-center py-1.5 leading-snug text-accent underline-offset-4 transition-colors hover:text-accent-hover hover:underline"
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
