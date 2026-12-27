export interface Category {
  slug: string;
  label: string;
  /** Judul tab dan hasil pencarian. Jaga di bawah 45 karakter, karena ditambah nama blog. */
  seoTitle: string;
  description: string;
  /** Kategori Contentful yang ikut tampil di halaman ini, dengan labelnya sendiri. */
  children?: { slug: string; label: string }[];
}

/** Slug harus sama dengan nilai field `category` di Contentful. */
export const CATEGORIES: Category[] = [
  {
    slug: "ai",
    label: "AI",
    seoTitle: "Berita AI: ChatGPT, Gemini, Claude",
    description:
      "Berita dan panduan memakai ChatGPT, Gemini, dan Claude, serta dampaknya bagi mahasiswa dan pekerja.",
  },
  {
    slug: "games",
    label: "Game",
    seoTitle: "Berita dan Rekomendasi Game",
    description:
      "Kabar rilis, rekomendasi, dan alasan sebuah game tetap ramai dimainkan.",
  },
  {
    slug: "teknologi",
    label: "Teknologi",
    seoTitle: "Berita Teknologi, Gadget, dan Smartphone",
    description:
      "Ulasan perangkat, tips Android dan Windows, serta teknologi untuk pendidikan dan bisnis.",
    children: [
      { slug: "os", label: "OS" },
      { slug: "gadget", label: "Gadget" },
      { slug: "smartphone", label: "Smartphone" },
    ],
  },
  {
    slug: "komunikasi",
    label: "Komunikasi",
    seoTitle: "Artikel Komunikasi, Media Sosial, dan Opini",
    description:
      "Komunikasi digital, budaya, pendidikan, dan cara pesan memengaruhi orang.",
    children: [{ slug: "opini", label: "Opini" }],
  },
];

export function getCategory(slug?: string | null): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

/** Kategori yang halamannya memuat `slug`, baik langsung maupun sebagai turunan. */
export function getParentCategory(slug?: string | null): Category | undefined {
  return CATEGORIES.find(
    (category) =>
      category.slug === slug ||
      category.children?.some((child) => child.slug === slug)
  );
}

/** Nama kategori artikel. Turunan memakai namanya sendiri, misalnya "OS". */
export function getCategoryLabel(slug?: string | null): string | undefined {
  const parent = getParentCategory(slug);
  return (
    parent?.children?.find((child) => child.slug === slug)?.label ??
    parent?.label
  );
}

/** Semua nilai `category` di Contentful yang tampil di halaman `slug`. */
export function getCategorySlugs(slug: string): string[] {
  const children = getCategory(slug)?.children ?? [];
  return [slug, ...children.map((child) => child.slug)];
}
