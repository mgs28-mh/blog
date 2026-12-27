import ListingPage, { listingMetadata } from "@/components/blog/listing";

export const metadata = listingMetadata();

export default function Page() {
  return <ListingPage />;
}
