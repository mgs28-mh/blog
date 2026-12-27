import { Block, Inline, Text } from "@contentful/rich-text-types";
import type { Article } from "@/lib/api";

/**
 * Recursively extracts plain text from Contentful Rich Text content
 */
export function extractTextFromRichText(content: Block | Inline | Text): string {
  // If it's a text node, return the value
  if ("value" in content && typeof content.value === "string") {
    return content.value;
  }

  // If it has content array, recursively extract text from children
  if ("content" in content && Array.isArray(content.content)) {
    return content.content
      .map((child) => extractTextFromRichText(child as Block | Inline | Text))
      .join(" ");
  }

  return "";
}

/**
 * Calculate reading time based on actual text content only (not JSON keys)
 */
export function calculateReadingTime(content: { json: Block }): string {
  const text = extractTextFromRichText(content.json);
  const words = text.trim().split(/\s+/).filter((word) => word.length > 0);
  const wordCount = words.length;
  const wordsPerMinute = 200;
  const minutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
  return `${minutes} menit baca`;
}

/** Tanggal panjang dalam bahasa Indonesia, atau null kalau field-nya kosong. */
export function formatDate(date?: string | null): string | null {
  if (!date) return null;
  return new Date(date).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

/**
 * Kapan artikel terakhir diperbarui. Tanggal terbit bisa lebih baru daripada
 * waktu publikasi di Contentful, jadi dipakai yang paling akhir.
 */
export function getModifiedDate(
  article: Pick<Article, "date" | "sys">
): Date | undefined {
  const times = [article.date, article.sys.publishedAt]
    .filter((value): value is string => Boolean(value))
    .map((value) => new Date(value).getTime());
  return times.length > 0 ? new Date(Math.max(...times)) : undefined;
}

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

/** Foto artikel yang dipotong Contentful ke ukuran kartu berbagi. */
export function getShareImageUrl(imageUrl: string): string {
  const { width, height } = SHARE_IMAGE_SIZE;
  return `${imageUrl}?w=${width}&h=${height}&fit=fill&fm=jpg&q=80`;
}
