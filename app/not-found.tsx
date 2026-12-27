import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import PageHeader from "@/components/ui/page-header";
import SearchForm from "@/components/ui/search-form";

export default function NotFound() {
  return (
    <PageHeader
      title="Halaman ini tidak ada"
      description="Alamatnya mungkin salah ketik, atau artikelnya sudah dipindah atau dihapus (404). Coba cari judulnya."
    >
      <div className="mt-8">
        <SearchForm />
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={buttonClasses("outline")}>
          Ke beranda
        </Link>
        <Link href="/blog" className={buttonClasses("outline")}>
          Indeks
        </Link>
      </div>
    </PageHeader>
  );
}
