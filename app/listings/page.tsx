import { Suspense } from "react";
import type { Metadata } from "next";
import { ListingsContent } from "@/components/ListingsContent";
import { getListings } from "@/data/listings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Listings",
  description: "Browse current homes for sale across Seattle and the Puget Sound.",
};

export default async function ListingsPage() {
  const listings = await getListings();

  return (
    <Suspense>
      <ListingsContent listings={listings} />
    </Suspense>
  );
}
