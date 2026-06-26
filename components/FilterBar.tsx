"use client";

import { ListingFilters, PropertyType } from "@/types";
import { priceRanges } from "@/lib/priceRanges";

const propertyTypes: (PropertyType | "All")[] = [
  "All",
  "Single Family",
  "Condo",
  "Townhouse",
  "Waterfront Estate",
];

const selectClasses =
  "w-full rounded-md border border-tan bg-white px-3 py-2 text-sm text-ink focus:outline-none focus-visible:border-clay";

interface FilterBarProps {
  filters: ListingFilters;
  onChange: (filters: ListingFilters) => void;
  resultCount: number;
}

export function FilterBar({ filters, onChange, resultCount }: FilterBarProps) {
  function handlePriceChange(label: string) {
    const range = priceRanges.find((r) => r.label === label) ?? priceRanges[0];
    onChange({ ...filters, minPrice: range.min, maxPrice: range.max });
  }

  const activePriceLabel =
    priceRanges.find((r) => r.min === filters.minPrice && r.max === filters.maxPrice)?.label ??
    priceRanges[0].label;

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <label htmlFor="filter-query" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
            Neighborhood or address
          </label>
          <input
            id="filter-query"
            type="text"
            value={filters.query}
            onChange={(event) => onChange({ ...filters, query: event.target.value })}
            placeholder="e.g. Ballard, Queen Anne…"
            className={selectClasses}
          />
        </div>

        <div>
          <label htmlFor="filter-price" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
            Price
          </label>
          <select
            id="filter-price"
            value={activePriceLabel}
            onChange={(event) => handlePriceChange(event.target.value)}
            className={selectClasses}
          >
            {priceRanges.map((range) => (
              <option key={range.label} value={range.label}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-beds" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
            Min beds
          </label>
          <select
            id="filter-beds"
            value={filters.beds}
            onChange={(event) => onChange({ ...filters, beds: Number(event.target.value) })}
            className={selectClasses}
          >
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n === 0 ? "Any" : `${n}+`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-type" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
            Type
          </label>
          <select
            id="filter-type"
            value={filters.type}
            onChange={(event) => onChange({ ...filters, type: event.target.value as ListingFilters["type"] })}
            className={selectClasses}
          >
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 text-sm text-ink/60">
        {resultCount} {resultCount === 1 ? "property" : "properties"} found
      </p>
    </div>
  );
}
