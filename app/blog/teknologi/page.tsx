import ListingPage, { listingMetadata } from "@/components/blog/listing";

export const metadata = listingMetadata("teknologi");

export default function Page() {
  return <ListingPage category="teknologi" />;
}
