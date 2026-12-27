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
  return listingParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { page } = await params;
  return listingMetadata(undefined, Number(page));
}

export default async function Page({ params }: PageProps) {
  const { page } = await params;
  return <ListingPage page={parsePageParam(page)} />;
}
