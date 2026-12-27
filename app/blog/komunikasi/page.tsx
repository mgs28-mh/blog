import ListingPage, { listingMetadata } from "@/components/blog/listing";

export const metadata = listingMetadata("komunikasi");

export default function Page() {
  return <ListingPage category="komunikasi" />;
}
