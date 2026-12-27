import ArticleGrid from "@/components/article/article-grid";
import { Article } from "@/lib/api";

export default function RelatedArticles({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="artikel-terkait">
      <h2
        id="artikel-terkait"
        className="mb-6 text-2xl font-bold tracking-tight text-ink"
      >
        Artikel terkait
      </h2>
      <ArticleGrid articles={articles} headingLevel="h3" />
    </section>
  );
}
