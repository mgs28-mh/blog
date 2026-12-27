import { getCategoryLabel } from "@/lib/categories";
import { formatDate } from "@/lib/utils";

interface ArticleMetaProps {
  date?: string | null;
  category?: string | null;
  onDark?: boolean;
}

export default function ArticleMeta({
  date,
  category,
  onDark = false,
}: ArticleMetaProps) {
  const label = getCategoryLabel(category);
  const formatted = formatDate(date);

  if (!label && !formatted) return null;

  return (
    <p
      className={`text-sm ${onDark ? "text-ink" : "text-muted"}`}
    >
      {label && (
        <span className="font-bold text-accent">
          {label}
        </span>
      )}
      {label && formatted && ", "}
      {formatted && <time dateTime={date ?? undefined}>{formatted}</time>}
    </p>
  );
}
