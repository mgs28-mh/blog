import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import ReadAlso from "@/components/article/read-also";
import RelatedArticles from "@/components/ui/related";
import SocialShareButtons from "@/components/ui/social";
import { getAllArticles, getArticle } from "@/lib/api";
import { getCategoryLabel, getParentCategory } from "@/lib/categories";
import { getMoreArticles } from "@/lib/related";
import { richTextRenderOptions, splitDocument } from "@/lib/contentful-renderer";
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateJsonLd,
} from "@/lib/schema";
import {
  calculateReadingTime,
  formatDate,
  getModifiedDate,
  getShareImageUrl,
  SHARE_IMAGE_SIZE,
} from "@/lib/utils";

const MAX_TITLE_LENGTH = 60;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const allArticles = await getAllArticles();
  return allArticles.map((article) => ({
    slug: article.slug,
  }));
}

interface GenerateMetadataProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: GenerateMetadataProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return {
      title: "Artikel Tidak Ditemukan | Kata Komunika",
      description: "Artikel yang Anda cari tidak ditemukan.",
    };
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://katakomunika.web.id";
  const canonicalUrl = `${siteUrl}/blog/${slug}`;
  const image = article.image
    ? { url: getShareImageUrl(article.image.url), ...SHARE_IMAGE_SIZE }
    : { url: `${siteUrl}/logo.webp`, width: 3300, height: 3300 };
  // Google memotong judul panjang, jadi nama blog hanya ditambahkan kalau muat.
  const titleWithSite = `${article.title} | Kata Komunika`;
  const title =
    titleWithSite.length <= MAX_TITLE_LENGTH ? titleWithSite : article.title;

  return {
    title,
    description: article.excerpt,
    authors: [{ name: article.author || "Galang Saputra" }],
    keywords: article.category
      ? [getCategoryLabel(article.category) ?? article.category, "blog", "artikel"]
      : ["blog", "artikel"],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description: article.excerpt,
      url: canonicalUrl,
      siteName: "Kata Komunika",
      locale: "id_ID",
      type: "article",
      publishedTime: article.date ?? undefined,
      modifiedTime: getModifiedDate(article)?.toISOString(),
      authors: [article.author || "Galang Saputra"],
      images: [
        {
          ...image,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.excerpt,
      images: [image.url],
    },
  };
}

interface BlogPostArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostArticlePage(
  props: BlogPostArticlePageProps
) {
  const params = await props.params;
  const draft = await draftMode();
  const isEnabled = draft.isEnabled;

  let article;
  try {
    article = await getArticle(params.slug, isEnabled);
    if (!article) {
      notFound();
    }
  } catch (error) {
    notFound();
  }

  const { related, readAlso } = await getMoreArticles(
    article.slug,
    article.category
  );
  const [firstHalf, secondHalf] = splitDocument(article.details.json);
  const readingTime = calculateReadingTime(article.details);
  const publishedDate = formatDate(article.date);
  const category = getParentCategory(article.category);
  const categoryLabel = getCategoryLabel(article.category);
  const articleUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://katakomunika.web.id"}/blog/${params.slug}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Beranda", url: "/" },
    { name: "Blog", url: "/blog" },
    ...(category
      ? [{ name: category.label, url: `/blog/${category.slug}` }]
      : []),
    { name: article.title, url: `/blog/${params.slug}` },
  ]);

  const breadcrumbLinks = [
    { label: "Beranda", href: "/" },
    { label: "Blog", href: "/blog" },
    ...(category
      ? [{ label: category.label, href: `/blog/${category.slug}` }]
      : []),
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 pt-6 md:pt-8 pb-16 md:pb-24">
      <article className="mx-auto max-w-2xl">
        <header>
          <nav aria-label="Breadcrumb" >
            <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
              {breadcrumbLinks.map(({ label, href }, index) => (
                <li key={href} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  <Link
                    href={href}
                    className={`inline-flex min-h-11 items-center underline-offset-4 hover:underline ${
                      href === `/blog/${category?.slug}`
                        ? "font-bold text-accent hover:text-accent-hover"
                        : "hover:text-accent"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight tracking-tight text-ink text-balance">
            {article.title}
          </h1>

          <p className="mt-4 text-muted">
            Oleh{" "}
            <Link
              href="/about"
              className="font-bold text-ink hover:text-accent"
            >
              Galang Saputra
            </Link>
          </p>
          <p className="mt-1 text-muted">
            {category && (
              <>
                <Link
                  href={`/blog/${category.slug}`}
                  className="font-bold text-accent hover:text-accent-hover hover:underline underline-offset-4"
                >
                  {categoryLabel}
                </Link>
                {", "}
              </>
            )}
            {publishedDate && (
              <>
                <time dateTime={article.date ?? undefined}>
                  {publishedDate}
                </time>
                {", "}
              </>
            )}
            {readingTime}
          </p>

          <div className="mt-6">
            <SocialShareButtons url={articleUrl} title={article.title} />
          </div>

          {article.image && (
            <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-xl bg-raised">
              <Image
                src={article.image.url}
                alt=""
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 720px) 100vw, 672px"
                className="object-cover"
              />
            </div>
          )}
        </header>

        <div className="mt-8 md:mt-10">
          {documentToReactComponents(firstHalf, richTextRenderOptions)}
          <ReadAlso articles={readAlso} />
          {documentToReactComponents(secondHalf, richTextRenderOptions)}
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <p className="mb-3 font-bold text-ink">Bagikan artikel ini</p>
          <SocialShareButtons url={articleUrl} title={article.title} />
        </div>
      </article>

      <aside className="mt-16 border-t border-line pt-12">
        <RelatedArticles articles={related} />
      </aside>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJsonLd(generateArticleSchema(article))}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJsonLd(breadcrumbSchema)}
      />
    </div>
  );
}
