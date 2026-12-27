import { Article, getArticlePage } from "@/lib/api";
import { getParentCategory } from "@/lib/categories";

const RELATED_COUNT = 3;
const READ_ALSO_COUNT = 3;
const POOL_SIZE = 100;

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Artikel lain untuk halaman artikel, tanpa ada yang muncul dua kali.
 * `related`: terbaru dari kategori yang sama, sisanya diisi artikel terbaru.
 * `readAlso`: acak dari kategori yang sama. Halaman artikel statis, jadi
 * acakannya berganti saat halaman dibuat ulang, bukan setiap kunjungan.
 */
export async function getMoreArticles(slug: string, category?: string) {
  const [sameCategory, latest, pool] = await Promise.all([
    getArticlePage(category, 1, RELATED_COUNT + 1),
    getArticlePage(undefined, 1, RELATED_COUNT * 2 + 1),
    getArticlePage(getParentCategory(category)?.slug, 1, POOL_SIZE),
  ]);

  const seen = new Set([slug]);
  const unseen = (article: Article) =>
    !seen.has(article.slug) && Boolean(seen.add(article.slug));

  const related: Article[] = [];
  for (const article of [...sameCategory.articles, ...latest.articles]) {
    if (related.length === RELATED_COUNT) break;
    if (unseen(article)) related.push(article);
  }
  const readAlso = shuffle(pool.articles.filter(unseen)).slice(
    0,
    READ_ALSO_COUNT
  );

  return { related, readAlso };
}
