import { Article } from "@/lib/api";
import ArticleCard from "./article-card";

interface ArticleGridProps {
  articles: Article[];
  headingLevel?: "h2" | "h3";
  /** Muat gambar baris pertama lebih dulu, untuk grid di bagian atas halaman. */
  priority?: boolean;
}

export default function ArticleGrid({
  articles,
  headingLevel,
  priority = false,
}: ArticleGridProps) {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <li key={article.sys.id}>
          <ArticleCard
            article={article}
            headingLevel={headingLevel}
            priority={priority && index < 3}
          />
        </li>
      ))}
    </ul>
  );
}
