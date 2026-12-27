import type { Metadata } from "next";
import Link from "next/link";
import ArticleGrid from "@/components/article/article-grid";
import FeaturedCard from "@/components/article/featured-card";
import PageHeader from "@/components/ui/page-header";
import { getArticlePage } from "@/lib/api";
import { CATEGORIES } from "@/lib/categories";

const title = "Kata Komunika - Komunikasi dan Teknologi";
const description =
  "Update Informasi dan Opini tentang komunikasi, teknologi, AI, dan game.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://katakomunika.web.id/" },
};

const FEATURED_COUNT = 2;
const LATEST_COUNT = 5;
const PER_CATEGORY = 3;

interface SectionHeadingProps {
  id: string;
  title: string;
  href: string;
  /** Nama lengkap tautan untuk pembaca layar, karena teksnya sama di tiap bagian. */
  linkLabel: string;
}

function SectionHeading({ id, title, href, linkLabel }: SectionHeadingProps) {
  return (
    <div className="mb-6 md:mb-8 flex flex-wrap items-center justify-between gap-x-6">
      <h2
        id={id}
        className="text-3xl md:text-4xl font-bold tracking-tight text-ink"
      >
        {title}
      </h2>
      <Link
        href={href}
        aria-label={linkLabel}
        className="inline-flex min-h-11 items-center font-bold text-accent hover:text-accent-hover hover:underline underline-offset-4"
      >
        Indeks
      </Link>
    </div>
  );
}

export default async function Home() {
  const [latest, ...byCategory] = await Promise.all([
    getArticlePage(undefined, 1, LATEST_COUNT),
    ...CATEGORIES.map(({ slug }) =>
      getArticlePage(slug, 1, LATEST_COUNT + PER_CATEGORY)
    ),
  ]);

  const featured = latest.articles.slice(0, FEATURED_COUNT);
  const others = latest.articles.slice(FEATURED_COUNT);
  const shown = new Set(latest.articles.map((article) => article.sys.id));
  const sections = CATEGORIES.map((category, index) => ({
    ...category,
    articles: byCategory[index].articles
      .filter((article) => !shown.has(article.sys.id))
      .slice(0, PER_CATEGORY),
  })).filter((section) => section.articles.length > 0);

  return (
    <>
      <PageHeader
        hero
        title={
          <>
            Cara <span className="text-accent">pesan</span> bekerja, kenapa{" "}
            <span className="text-accent">teknologi</span> penting, dan{" "}
            <span className="whitespace-nowrap">hal-hal</span> di antaranya.
          </>
        }
        description={description}
      />

      {featured.length > 0 && (
        <section
          aria-labelledby="terbaru"
          className="max-w-6xl mx-auto px-6 pb-16 md:pb-24"
        >
          <SectionHeading
            id="terbaru"
            title="Terbaru"
            href="/blog"
            linkLabel="Indeks semua artikel"
          />
          <div className="space-y-10">
            <div className="grid gap-6 lg:grid-cols-2">
              {featured.map((article) => (
                <FeaturedCard key={article.sys.id} article={article} />
              ))}
            </div>
            <ArticleGrid articles={others} headingLevel="h3" />
          </div>
        </section>
      )}

      {sections.map(({ slug, label, articles }, index) => (
        <section
          key={slug}
          aria-labelledby={`kategori-${slug}`}
          className={index % 2 === 0 ? "bg-raised" : undefined}
        >
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
            <SectionHeading
              id={`kategori-${slug}`}
              title={label}
              href={`/blog/${slug}`}
              linkLabel={`Indeks artikel ${label}`}
            />
            <ArticleGrid
              articles={articles}
              headingLevel="h3"
            />
          </div>
        </section>
      ))}
    </>
  );
}
