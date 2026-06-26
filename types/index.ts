export type ListingStatus = "New" | "For Sale" | "Sold" | "Pending";

export type PropertyType = "Single Family" | "Condo" | "Townhouse" | "Waterfront Estate";

export interface Listing {
  slug: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  lotSqft?: number;
  yearBuilt: number;
  type: PropertyType;
  status: ListingStatus;
  description: string;
  amenities: string[];
  images: string[];
  agentId: string;
  lat: number;
  lng: number;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  specialty: string;
  phone: string;
  email: string;
  photo: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export interface ListingFilters {
  query: string;
  minPrice: number;
  maxPrice: number;
  beds: number;
  type: PropertyType | "All";
}

export interface InquiryInput {
  name: string;
  email: string;
  phone?: string;
  inquiryType: string;
  message: string;
  context?: string;
}
