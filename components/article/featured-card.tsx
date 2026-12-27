import Image from "next/image";
import Link from "next/link";
import { Article } from "@/lib/api";
import ArticleMeta from "./article-meta";

/** Kartu besar dengan judul di atas foto, untuk artikel terbaru di beranda. */
export default function FeaturedCard({ article }: { article: Article }) {
  return (
    <article>
      <Link
        href={`/blog/${article.slug}`}
        className="relative flex h-[300px] items-end overflow-hidden rounded-xl bg-raised lg:h-[400px]"
      >
        {article.image && (
          <Image
            src={article.image.url}
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 540px"
            className="object-cover"
          />
        )}
        {/* Gradien menempel pada blok teks supaya kontrasnya terjaga berapa pun panjang judulnya. */}
        <div className="relative w-full bg-gradient-to-t from-canvas/90 via-canvas/85 via-70% to-transparent px-6 pt-24 pb-6 lg:px-8 lg:pb-8">
          <ArticleMeta
            date={article.date}
            category={article.category}
            onDark
          />
          <h3 className="mt-1 text-xl lg:text-2xl font-bold leading-snug text-ink text-pretty line-clamp-3">
            {article.title}
          </h3>
        </div>
      </Link>
    </article>
  );
}
