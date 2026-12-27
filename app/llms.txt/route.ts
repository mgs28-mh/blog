import { getArticlesPreview, MAX_ITEMS } from "@/lib/api";
import { CATEGORIES, getParentCategory } from "@/lib/categories";

export const revalidate = 3600;

const baseUrl = "https://katakomunika.web.id";

export async function GET() {
  let articleSection = "";

  try {
    const articles = await getArticlesPreview(MAX_ITEMS);

    const formatList = (items: typeof articles) =>
      items
        .map((a) => `- [${a.title}](${baseUrl}/blog/${a.slug})${a.excerpt ? ` - ${a.excerpt}` : ""}`)
        .join("\n");

    for (const { slug, label } of CATEGORIES) {
      const items = articles.filter((a) => getParentCategory(a.category)?.slug === slug);
      if (items.length > 0) {
        articleSection += `\n## Artikel ${label}\n${formatList(items)}\n`;
      }
    }

    const others = articles.filter((a) => !getParentCategory(a.category));
    if (others.length > 0) {
      articleSection += `\n## Artikel Lainnya\n${formatList(others)}\n`;
    }
  } catch {
    articleSection = `\n## Artikel\nDaftar lengkap artikel tersedia di ${baseUrl}/sitemap.xml\n`;
  }

  const body = `# Kata Komunika

Dapatkan artikel, wawasan, dan tips seputar komunikasi dan teknologi informasi terbaru.

## Key Pages
- [Beranda](${baseUrl}/) - Halaman utama.
- [Profil](${baseUrl}/about) - Informasi tentang Kata Komunika dan penulisnya, Galang Saputra.
- [Blog](${baseUrl}/blog) - Indeks artikel.
${CATEGORIES.map(({ slug, label }) => `- [${label}](${baseUrl}/blog/${slug}) - Kategori ${label}.`).join("\n")}
${articleSection}
## Sitemap
${baseUrl}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
