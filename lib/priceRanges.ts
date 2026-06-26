export interface PriceRange {
  id: string;
  label: string;
  min: number;
  max: number;
}

export const priceRanges: PriceRange[] = [
  { id: "any", label: "Any price", min: 0, max: Infinity },
  { id: "under-750k", label: "Under $750K", min: 0, max: 750000 },
  { id: "750k-1.5m", label: "$750K – $1.5M", min: 750000, max: 1500000 },
  { id: "1.5m-3m", label: "$1.5M – $3M", min: 1500000, max: 3000000 },
  { id: "3m-plus", label: "$3M+", min: 3000000, max: Infinity },
];

export function getPriceRangeById(id: string): PriceRange {
  return priceRanges.find((range) => range.id === id) ?? priceRanges[0];
}
