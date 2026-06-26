"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FilterBar } from "@/components/FilterBar";
import { PropertyCard } from "@/components/PropertyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Listing, ListingFilters, PropertyType } from "@/types";
import { getPriceRangeById } from "@/lib/priceRanges";

const PAGE_SIZE = 6;

function buildInitialFilters(searchParams: URLSearchParams): ListingFilters {
  const priceParam = searchParams.get("price");
  const range = priceParam ? getPriceRangeById(priceParam) : getPriceRangeById("any");

  return {
    query: searchParams.get("query") ?? "",
    minPrice: range.min,
    maxPrice: range.max,
    beds: Number(searchParams.get("beds") ?? 0),
    type: (searchParams.get("type") as PropertyType | "All") ?? "All",
  };
}

interface ListingsContentProps {
  listings: Listing[];
}

export function ListingsContent({ listings }: ListingsContentProps) {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<ListingFilters>(() => buildInitialFilters(searchParams));
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    return listings.filter((listing) => {
      const matchesQuery =
        filters.query.trim() === "" ||
        `${listing.address} ${listing.neighborhood}`.toLowerCase().includes(filters.query.trim().toLowerCase());
      const matchesPrice = listing.price >= filters.minPrice && listing.price <= filters.maxPrice;
      const matchesBeds = listing.beds >= filters.beds;
      const matchesType = filters.type === "All" || listing.type === filters.type;
      return matchesQuery && matchesPrice && matchesBeds && matchesType;
    });
  }, [filters]);

  function handleFiltersChange(next: ListingFilters) {
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
  }

  const visible = filtered.slice(0, visibleCount);

  return (
    <div className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Inventory" title="Every listing, one list" />

        <div className="mt-10">
          <FilterBar filters={filters} onChange={handleFiltersChange} resultCount={filtered.length} />
        </div>

        {visible.length === 0 ? (
          <div className="mt-16 flex flex-col items-center gap-2 text-center">
            <p className="text-lg font-semibold text-navy">No listings match those filters.</p>
            <p className="text-sm text-ink/60">Try widening the price range or clearing the neighborhood search.</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((listing, index) => (
              <Reveal key={listing.slug} delay={(index % PAGE_SIZE) * 0.05}>
                <PropertyCard listing={listing} imageAspect="aspect-[4/3]" />
              </Reveal>
            ))}
          </div>
        )}

        {visibleCount < filtered.length ? (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className="inline-flex items-center justify-center rounded-full border border-clay px-6 py-3 text-sm font-semibold uppercase tracking-wide text-navy transition-colors hover:bg-clay hover:text-cream"
            >
              Load more
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
