import { supabase } from "@/lib/supabase";
import { Listing } from "@/types";

// Row shape as stored in Postgres (snake_case) — mapped to the camelCase
// `Listing` type the rest of the app already expects.
interface ListingRow {
  slug: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  lot_sqft: number | null;
  year_built: number;
  type: Listing["type"];
  status: Listing["status"];
  description: string;
  amenities: string[];
  images: string[];
  agent_id: string;
  lat: number;
  lng: number;
}

function mapListing(row: ListingRow): Listing {
  return {
    slug: row.slug,
    address: row.address,
    neighborhood: row.neighborhood,
    city: row.city,
    state: row.state,
    price: row.price,
    beds: row.beds,
    baths: row.baths,
    sqft: row.sqft,
    lotSqft: row.lot_sqft ?? undefined,
    yearBuilt: row.year_built,
    type: row.type,
    status: row.status,
    description: row.description,
    amenities: row.amenities,
    images: row.images,
    agentId: row.agent_id,
    lat: row.lat,
    lng: row.lng,
  };
}

export async function getListings(): Promise<Listing[]> {
  const { data, error } = await supabase.from("listings").select("*").order("slug");
  if (error) throw error;
  return (data as ListingRow[]).map(mapListing);
}

export async function getListingBySlug(slug: string): Promise<Listing | undefined> {
  const { data, error } = await supabase.from("listings").select("*").eq("slug", slug).maybeSingle();
  if (error) throw error;
  return data ? mapListing(data as ListingRow) : undefined;
}

export async function getRelatedListings(current: Listing, count = 3): Promise<Listing[]> {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .neq("slug", current.slug)
    .neq("neighborhood", current.neighborhood)
    .limit(count);
  if (error) throw error;
  return (data as ListingRow[]).map(mapListing);
}
