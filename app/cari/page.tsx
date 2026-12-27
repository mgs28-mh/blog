import type { Metadata } from "next";
import { Suspense } from "react";
import ArticleGrid from "@/components/article/article-grid";
import PageHeader from "@/components/ui/page-header";
import SearchForm from "@/components/ui/search-form";
import { searchArticles } from "@/lib/api";

export const metadata: Metadata = {
  title: "Cari Artikel - Kata Komunika",
  description: "Cari artikel Kata Komunika berdasarkan judul dan ringkasan.",
  robots: { index: false, follow: true },
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string | string[] }>;
}

function Message({ children }: { children: React.ReactNode }) {
  return (
    <p role="status" className="text-muted">
      {children}
    </p>
  );
}

async function Results({ keyword }: { keyword: string }) {
  let result;
  try {
    result = await searchArticles(keyword);
  } catch (error) {
    console.error("Pencarian gagal:", error);
    return (
      <Message>
        Pencarian sedang bermasalah. Tekan Cari sekali lagi, atau buka daftar
        artikel lewat menu.
      </Message>
    );
  }

  const { articles, pagination } = result;

  if (articles.length === 0) {
    return (
      <Message>
        Tidak ada artikel yang cocok dengan &ldquo;{keyword}&rdquo;. Coba kata
        yang lebih pendek atau lebih umum.
      </Message>
    );
  }

  return (
    <>
      <Message>
        {pagination.totalItems} artikel cocok dengan &ldquo;{keyword}&rdquo;
        {pagination.totalItems > articles.length &&
          `, menampilkan ${articles.length} terbaru`}
        .
      </Message>
      <div className="mt-6">
        <ArticleGrid articles={articles} />
      </div>
    </>
  );
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const keyword = (Array.isArray(q) ? q[0] : q ?? "").trim().slice(0, 100);

  return (
    <>
      <PageHeader
        title="Cari artikel"
        description="Pencarian mencakup judul dan ringkasan artikel."
      >
        <div className="mt-6">
          <SearchForm defaultValue={keyword} />
        </div>
      </PageHeader>
      <div className="max-w-6xl mx-auto px-6 pb-16 md:pb-24">
        {keyword && (
          <Suspense
            key={keyword}
            fallback={<Message>Mencari &ldquo;{keyword}&rdquo;&hellip;</Message>}
          >
            <Results keyword={keyword} />
          </Suspense>
        )}
      </div>
    </>
  );
}
