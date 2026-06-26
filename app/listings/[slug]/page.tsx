import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getListingBySlug, getRelatedListings } from "@/data/listings";
import { getAgentById } from "@/data/agents";
import { ImageGallery } from "@/components/ImageGallery";
import { Map } from "@/components/MapLoader";
import { ContactForm } from "@/components/ContactForm";
import { PropertyCard } from "@/components/PropertyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { formatBaths, formatFullPrice } from "@/lib/utils";

// Listings live in Supabase and change independently of deploys, so this
// (and the other data-backed pages) render per-request rather than at build time.
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) return { title: "Listing not found" };

  return {
    title: `${listing.address}, ${listing.neighborhood}`,
    description: listing.description,
  };
}

export default async function ListingDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) notFound();

  const [agent, related] = await Promise.all([
    getAgentById(listing.agentId),
    getRelatedListings(listing),
  ]);

  return (
    <div className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
              {listing.neighborhood}, {listing.city} {listing.state}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {listing.address}
            </h1>
          </div>
          <p className="text-3xl font-extrabold text-clay">{formatFullPrice(listing.price)}</p>
        </div>

        <div className="mt-8">
          <ImageGallery images={listing.images} alt={listing.address} />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <div className="grid grid-cols-2 gap-4 rounded-lg bg-white p-6 shadow-sm sm:grid-cols-4">
              <Spec label="Beds" value={listing.beds} />
              <Spec label="Baths" value={formatBaths(listing.baths)} />
              <Spec label="Sqft" value={listing.sqft.toLocaleString()} />
              <Spec label="Year built" value={listing.yearBuilt} />
            </div>

            <div className="mt-10">
              <SectionHeading title="About this home" />
              <p className="mt-4 text-base leading-relaxed text-ink/80">{listing.description}</p>
            </div>

            <div className="mt-10">
              <h3 className="text-lg font-extrabold text-navy">Amenities</h3>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {listing.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-2 text-sm text-ink/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-clay" />
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <h3 className="text-lg font-extrabold text-navy">Location</h3>
              <Map
                lat={listing.lat}
                lng={listing.lng}
                label={`${listing.address}, ${listing.neighborhood}`}
                className="mt-4 h-64 w-full"
              />
            </div>
          </div>

          <aside className="flex flex-col gap-6">
            {agent ? (
              <div className="rounded-lg bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 overflow-hidden rounded-full">
                    <Image src={agent.photo} alt={agent.name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-extrabold text-navy">{agent.name}</p>
                    <p className="text-xs uppercase tracking-wide text-clay">{agent.title}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-col gap-1 text-sm text-ink/80">
                  <a href={`tel:${agent.phone}`} className="hover:text-clay">{agent.phone}</a>
                  <a href={`mailto:${agent.email}`} className="hover:text-clay">{agent.email}</a>
                </div>
              </div>
            ) : null}

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-navy">Schedule a viewing</h3>
              <p className="mt-1 text-sm text-ink/60">We&apos;ll follow up within one business day.</p>
              <div className="mt-5">
                <ContactForm context={`Listing: ${listing.address}`} />
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <div className="mt-20">
            <SectionHeading eyebrow="Nearby" title="You might also like" />
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {related.map((relatedListing) => (
                <PropertyCard key={relatedListing.slug} listing={relatedListing} imageAspect="aspect-[4/3]" />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="text-center">
      <p className="text-2xl font-extrabold text-navy">{value}</p>
      <p className="text-xs uppercase tracking-wide text-ink/50">{label}</p>
    </div>
  );
}
