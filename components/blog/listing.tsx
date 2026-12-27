import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ArticleGrid from "@/components/article/article-grid";
import CategoryNav from "@/components/blog/category-nav";
import Pagination from "@/components/blog/pagination";
import PaginationLinks from "@/components/blog/pagination-links";
import PageHeader from "@/components/ui/page-header";
import { getArticlePage } from "@/lib/api";
import { getCategory } from "@/lib/categories";
import {
  generateBlogSchema,
  generateBreadcrumbSchema,
  generateJsonLd,
} from "@/lib/schema";

const BASE_URL = "https://katakomunika.web.id";

/** Konfigurasi satu daftar artikel. Tanpa kategori berarti semua artikel. */
function getListing(categorySlug?: string) {
  const category = getCategory(categorySlug);
  return {
    category,
    path: category ? `/blog/${category.slug}` : "/blog",
    heading: category ? category.label : "Indeks artikel",
    metaTitle: category?.seoTitle ?? "Indeks Artikel Komunikasi dan Teknologi",
    description:
      category?.description ??
      "Tulisan tentang AI, game, teknologi, dan komunikasi, diurutkan dari yang terbaru.",
    pageSize: category ? 6 : 9,
  };
}

export function listingMetadata(categorySlug?: string, page = 1): Metadata {
  const { path, metaTitle, description } = getListing(categorySlug);
  const title =
    page > 1
      ? `${metaTitle} - Halaman ${page} - Kata Komunika`
      : `${metaTitle} - Kata Komunika`;
  const url = `${BASE_URL}${path}${page > 1 ? `/page/${page}` : ""}`;
  const image = `${BASE_URL}/logo.webp`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Kata Komunika",
      images: [{ url: image, width: 3300, height: 3300, alt: "Kata Komunika" }],
      locale: "id_ID",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Halaman 2 dan seterusnya. Halaman 1 dilayani oleh URL dasarnya. */
export async function listingParams(categorySlug?: string) {
  const { pageSize } = getListing(categorySlug);
  const { pagination } = await getArticlePage(categorySlug, 1, pageSize);
  return Array.from(
    { length: Math.max(pagination.totalPages - 1, 0) },
    (_, i) => ({ page: String(i + 2) })
  );
}

/** Mengubah segmen URL jadi nomor halaman, dan mengalihkan /page/1. */
export function parsePageParam(param: string, categorySlug?: string): number {
  if (!/^[1-9]\d{0,4}$/.test(param)) notFound();
  if (param === "1") permanentRedirect(getListing(categorySlug).path);
  return Number(param);
}

interface ListingPageProps {
  category?: string;
  page?: number;
}

export default async function ListingPage({
  category: categorySlug,
  page = 1,
}: ListingPageProps) {
  const { category, path, heading, metaTitle, description, pageSize } =
    getListing(categorySlug);
  const { articles, pagination } = await getArticlePage(
    categorySlug,
    page,
    pageSize
  );

  if (page > 1 && page > pagination.totalPages) notFound();

  const pagePath = page > 1 ? `${path}/page/${page}` : path;

  return (
    <>
      <PaginationLinks
        currentPage={page}
        hasNextPage={pagination.hasNextPage}
        hasPreviousPage={pagination.hasPreviousPage}
        baseUrl={BASE_URL}
        category={category?.slug}
      />

      <PageHeader title={heading} description={description}>
        <CategoryNav current={category?.slug} />
      </PageHeader>

      <div className="max-w-6xl mx-auto px-6 pb-16 md:pb-24">
        {articles.length === 0 ? (
          <p
            className="py-12 text-muted"
          >
            Belum ada artikel di kategori ini. Pilih kategori lain di atas.
          </p>
        ) : (
          <ArticleGrid articles={articles} priority />
        )}
        <Pagination pagination={pagination} basePath={path} />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJsonLd(
          generateBlogSchema(articles, {
            path: pagePath,
            name: `${metaTitle} - Kata Komunika`,
            description,
          })
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJsonLd(
          generateBreadcrumbSchema([
            { name: "Beranda", url: "/" },
            { name: "Blog", url: "/blog" },
            ...(category ? [{ name: category.label, url: path }] : []),
          ])
        )}
      />
    </>
  );
}
