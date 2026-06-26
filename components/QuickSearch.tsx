"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/Button";
import { priceRanges } from "@/lib/priceRanges";

const selectClasses =
  "w-full rounded-md border border-tan bg-white px-3 py-2.5 text-sm text-ink focus:outline-none focus-visible:border-clay";

export function QuickSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [price, setPrice] = useState("any");
  const [beds, setBeds] = useState("0");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("query", query);
    if (price !== "any") params.set("price", price);
    if (beds !== "0") params.set("beds", beds);
    router.push(`/listings${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative z-10 mx-auto -mt-12 flex w-full max-w-5xl flex-col gap-4 rounded-lg bg-white p-6 shadow-xl sm:flex-row sm:items-end sm:gap-3"
    >
      <div className="flex-1">
        <label htmlFor="quick-query" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
          Neighborhood or address
        </label>
        <input
          id="quick-query"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="e.g. Ballard, Queen Anne…"
          className={selectClasses}
        />
      </div>

      <div className="sm:w-48">
        <label htmlFor="quick-price" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
          Price
        </label>
        <select id="quick-price" value={price} onChange={(event) => setPrice(event.target.value)} className={selectClasses}>
          {priceRanges.map((range) => (
            <option key={range.id} value={range.id}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:w-32">
        <label htmlFor="quick-beds" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy">
          Min beds
        </label>
        <select id="quick-beds" value={beds} onChange={(event) => setBeds(event.target.value)} className={selectClasses}>
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n === 0 ? "Any" : `${n}+`}
            </option>
          ))}
        </select>
      </div>

      <Button type="submit" className="sm:w-auto">
        Search
      </Button>
    </form>
  );
}
