import ListingPage, { listingMetadata } from "@/components/blog/listing";

export const metadata = listingMetadata("games");

export default function Page() {
  return <ListingPage category="games" />;
}
