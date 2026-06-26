import Image from "next/image";
import Link from "next/link";
import { Listing } from "@/types";
import { formatBaths, formatFullPrice } from "@/lib/utils";

const statusClasses: Record<Listing["status"], string> = {
  New: "bg-clay text-cream",
  "For Sale": "bg-navy text-cream",
  Sold: "bg-tan text-navy",
  Pending: "bg-navy-light text-cream",
};

interface PropertyCardProps {
  listing: Listing;
  priority?: boolean;
  /** Pass a fixed aspect class (e.g. "aspect-[4/3]"), or omit to let the
   * image fill the remaining height of a variable-height grid cell. */
  imageAspect?: string;
}

export function PropertyCard({ listing, priority = false, imageAspect }: PropertyCardProps) {
  return (
    <Link
      href={`/listings/${listing.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
    >
      <div className={`relative overflow-hidden ${imageAspect ?? "min-h-45 flex-1"}`}>
        <Image
          src={listing.images[0]}
          alt={`${listing.address}, ${listing.neighborhood}`}
          fill
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${statusClasses[listing.status]}`}
        >
          {listing.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xl font-extrabold text-navy">{formatFullPrice(listing.price)}</p>
        <p className="text-sm font-medium text-ink">{listing.address}</p>
        <p className="text-xs uppercase tracking-wide text-clay">
          {listing.neighborhood}, {listing.state}
        </p>
        <p className="mt-auto pt-3 text-sm text-ink/70">
          {listing.beds} bed · {formatBaths(listing.baths)} bath · {listing.sqft.toLocaleString()} sqft
        </p>
      </div>
    </Link>
  );
}
