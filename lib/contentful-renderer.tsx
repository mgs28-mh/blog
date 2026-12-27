import { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { BLOCKS, INLINES, Block, Document, Inline, Text } from "@contentful/rich-text-types";
import { Options } from "@contentful/rich-text-react-renderer";

type ContentNode = Block | Inline;
type TextNode = Text & { value: string };

/**
 * Extract text content from heading node for ID generation
 */
function getHeadingText(node: ContentNode): string {
  return (node.content as TextNode[])
    ?.map((child) => child.value || "")
    .join("")
    .trim();
}

/**
 * Generate slug ID from text for anchor links
 */
function generateSlugId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

const HEADINGS: string[] = [
  BLOCKS.HEADING_1,
  BLOCKS.HEADING_2,
  BLOCKS.HEADING_3,
  BLOCKS.HEADING_4,
];

/**
 * Membagi isi artikel jadi dua di jeda alami yang paling dekat ke tengah:
 * setelah paragraf, dan sebelum paragraf atau heading berikutnya. Dengan begitu
 * daftar, gambar, dan kutipan tidak terpisah dari paragraf pengantarnya.
 * Tanpa jeda yang cocok, bagian kedua kosong.
 */
export function splitDocument(document: Document): [Document, Document] {
  const { content } = document;
  const middle = content.length / 2;
  let splitAt = content.length;

  for (let i = 2; i < content.length; i++) {
    const next = content[i].nodeType;
    const isBreak =
      content[i - 1].nodeType === BLOCKS.PARAGRAPH &&
      (next === BLOCKS.PARAGRAPH || HEADINGS.includes(next));
    if (isBreak && Math.abs(i - middle) < Math.abs(splitAt - middle)) {
      splitAt = i;
    }
  }

  return [
    { ...document, content: content.slice(0, splitAt) },
    { ...document, content: content.slice(splitAt) },
  ];
}

/**
 * Rich text render options for Contentful content
 */
export const richTextRenderOptions: Options = {
  renderNode: {
    [BLOCKS.PARAGRAPH]: (_node, children: ReactNode) => (
      <p className="mb-5 text-[1.0625rem] sm:text-lg leading-[1.8] text-ink">
        {children}
      </p>
    ),
    // Dirender sebagai <h2>, bukan <h1> — halaman artikel sudah punya <h1>
    // sendiri (judul artikel), jadi heading level tertinggi di body
    // konten harus tetap <h2> agar hierarki heading per halaman tidak ganda.
    [BLOCKS.HEADING_1]: (node, children: ReactNode) => {
      const text = getHeadingText(node);
      const id = generateSlugId(text);
      return (
        <h2 id={id} className="text-3xl sm:text-4xl font-bold tracking-tight mt-12 sm:mt-16 mb-6 text-ink scroll-mt-24">
          {children}
        </h2>
      );
    },
    [BLOCKS.HEADING_2]: (node, children: ReactNode) => {
      const text = getHeadingText(node);
      const id = generateSlugId(text);
      return (
        <h2 id={id} className="text-2xl sm:text-3xl font-bold tracking-tight mt-10 sm:mt-14 mb-4 text-ink scroll-mt-24">
          {children}
        </h2>
      );
    },
    [BLOCKS.HEADING_3]: (node, children: ReactNode) => {
      const text = getHeadingText(node);
      const id = generateSlugId(text);
      return (
        <h3 id={id} className="text-xl sm:text-2xl font-bold tracking-tight mt-8 sm:mt-10 mb-3 text-ink scroll-mt-24">
          {children}
        </h3>
      );
    },
    [BLOCKS.HEADING_4]: (_node, children: ReactNode) => (
      <h4 className="text-lg sm:text-xl font-semibold tracking-tight mt-6 sm:mt-8 mb-3 text-ink">{children}</h4>
    ),
    [BLOCKS.UL_LIST]: (_node, children: ReactNode) => (
      <ul className="list-disc pl-5 mb-6 space-y-2.5 marker:text-accent">
        {children}
      </ul>
    ),
    [BLOCKS.OL_LIST]: (_node, children: ReactNode) => (
      <ol className="list-decimal pl-5 mb-6 space-y-2.5 marker:text-accent marker:font-semibold">
        {children}
      </ol>
    ),
    [BLOCKS.LIST_ITEM]: (_node, children: ReactNode) => (
      <li className="text-[1.0625rem] sm:text-lg leading-[1.75] text-ink pl-1 [&>p]:mb-2">{children}</li>
    ),
    [BLOCKS.QUOTE]: (_node, children: ReactNode) => (
      <blockquote className="border-l-2 border-edge pl-5 my-8 text-lg sm:text-xl leading-relaxed text-ink [&_p]:text-inherit [&>p]:mb-0 [&>p:not(:last-child)]:mb-3">
        {children}
      </blockquote>
    ),
    [BLOCKS.EMBEDDED_ASSET]: (node) => {
      const target = node.data.target as {
        fields?: {
          file?: { url: string };
          title?: string;
          description?: string;
        };
      };
      const file = target?.fields?.file;
      const title = target?.fields?.title;
      const description = target?.fields?.description;

      if (!file) return null;

      return (
        <figure className="my-8 sm:my-10">
          <div className="aspect-[16/10] w-full relative overflow-hidden rounded-xl">
            <Image
              src={`https:${file.url}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
              alt={description || title || ""}
              className="object-cover"
            />
          </div>
          {(title || description) && (
            <figcaption className="mt-3">
              {title && (
                <div className="font-medium text-sm text-ink">{title}</div>
              )}
              {description && (
                <div className="text-sm text-muted mt-0.5">{description}</div>
              )}
            </figcaption>
          )}
        </figure>
      );
    },
    [INLINES.HYPERLINK]: (node, children: ReactNode) => (
      <Link
        href={node.data.uri}
        className="text-accent-hover underline decoration-accent/40 decoration-[1.5px] underline-offset-[3px] hover:decoration-accent transition-colors duration-200"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </Link>
    ),
  },
  renderMark: {
    bold: (text: ReactNode) => (
      <strong className="font-semibold text-ink">{text}</strong>
    ),
    italic: (text: ReactNode) => <em className="italic">{text}</em>,
    underline: (text: ReactNode) => <u className="underline">{text}</u>,
    code: (text: ReactNode) => (
      <code className="font-mono bg-raised px-1.5 py-0.5 text-[0.9em] text-ink">
        {text}
      </code>
    ),
  },
};
