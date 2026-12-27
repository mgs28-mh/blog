import Image from "next/image";
import Link from "next/link";
import { Article } from "@/lib/api";
import ArticleMeta from "./article-meta";

interface ArticleCardProps {
  article: Article;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}

export default function ArticleCard({
  article,
  headingLevel: Heading = "h2",
  priority = false,
}: ArticleCardProps) {
  return (
    <article>
      <Link href={`/blog/${article.slug}`} className="block rounded-xl">
        {article.image && (
          <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl bg-line">
            <Image
              src={article.image.url}
              alt=""
              fill
              priority={priority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 352px"
              className="object-cover"
            />
          </div>
        )}
        <ArticleMeta
          date={article.date}
          category={article.category}
        />
        <Heading className="mt-1 text-xl font-bold leading-snug text-ink text-pretty line-clamp-3">
          {article.title}
        </Heading>
        <p className="mt-2 text-base leading-relaxed text-muted text-pretty">
          {article.excerpt}
        </p>
      </Link>
    </article>
  );
}
