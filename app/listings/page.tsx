import { Suspense } from "react";
import type { Metadata } from "next";
import { ListingsContent } from "@/components/ListingsContent";

export const metadata: Metadata = {
  title: "Listings",
  description: "Browse current homes for sale across Seattle and the Puget Sound.",
};

export default function ListingsPage() {
  return (
    <Suspense>
      <ListingsContent />
    </Suspense>
  );
}
