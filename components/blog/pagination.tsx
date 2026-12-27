import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PaginationInfo } from "@/lib/api";

interface PaginationProps {
  pagination: PaginationInfo;
  basePath: string;
}

const itemClass =
  "inline-flex size-11 items-center justify-center rounded-lg font-bold transition-colors";

export default function Pagination({ pagination, basePath }: PaginationProps) {
  const { currentPage, totalPages } = pagination;
  if (totalPages <= 1) return null;

  const pageHref = (page: number) =>
    page === 1 ? basePath : `${basePath}/page/${page}`;

  const count = Math.min(5, totalPages);
  const start = Math.min(
    Math.max(1, currentPage - 2),
    totalPages - count + 1
  );
  const pages = Array.from({ length: count }, (_, i) => start + i);

  return (
    <nav
      aria-label="Halaman artikel"
      className="mt-12"
    >
      <ul className="flex flex-wrap items-center justify-center gap-1">
        {pagination.hasPreviousPage && (
          <li>
            <Link
              href={pageHref(currentPage - 1)}
              rel="prev"
              aria-label="Halaman sebelumnya"
              className={`${itemClass} text-ink hover:text-accent`}
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </Link>
          </li>
        )}
        {pages.map((page) => (
          <li key={page}>
            <Link
              href={pageHref(page)}
              aria-label={`Halaman ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
              className={`${itemClass} ${
                page === currentPage
                  ? "bg-accent text-canvas"
                  : "text-ink hover:text-accent"
              }`}
            >
              {page}
            </Link>
          </li>
        ))}
        {pagination.hasNextPage && (
          <li>
            <Link
              href={pageHref(currentPage + 1)}
              rel="next"
              aria-label="Halaman berikutnya"
              className={`${itemClass} text-ink hover:text-accent`}
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
