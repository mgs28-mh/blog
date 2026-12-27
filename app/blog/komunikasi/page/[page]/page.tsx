import type { Metadata } from "next";
import ListingPage, {
  listingMetadata,
  listingParams,
  parsePageParam,
} from "@/components/blog/listing";

interface PageProps {
  params: Promise<{ page: string }>;
}

export function generateStaticParams() {
  return listingParams("komunikasi");
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { page } = await params;
  return listingMetadata("komunikasi", Number(page));
}

export default async function Page({ params }: PageProps) {
  const { page } = await params;
  return <ListingPage category="komunikasi" page={parsePageParam(page, "komunikasi")} />;
}
