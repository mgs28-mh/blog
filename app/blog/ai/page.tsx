import ListingPage, { listingMetadata } from "@/components/blog/listing";

export const metadata = listingMetadata("ai");

export default function Page() {
  return <ListingPage category="ai" />;
}
