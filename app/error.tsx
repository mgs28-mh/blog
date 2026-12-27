"use client";

import { useEffect } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import PageHeader from "@/components/ui/page-header";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageHeader
      title="Halaman gagal dimuat"
      description="Ada gangguan saat mengambil isi halaman ini. Coba muat ulang. Kalau masih gagal, buka lagi beberapa menit lagi."
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className={buttonClasses()}>
          Muat ulang
        </button>
        <Link href="/" className={buttonClasses("outline")}>
          Ke beranda
        </Link>
      </div>
    </PageHeader>
  );
}
