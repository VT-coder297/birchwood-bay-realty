export function formatPrice(price: number): string {
  if (price >= 1000000) {
    return `$${(price / 1000000).toFixed(price % 1000000 === 0 ? 0 : 2)}M`;
  }
  return `$${Math.round(price / 1000)}K`;
}

export function formatFullPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatBaths(baths: number): string {
  return baths % 1 === 0 ? `${baths}` : baths.toFixed(1);
}
