"use client";

import dynamic from "next/dynamic";

// Leaflet touches `window` at module-evaluation time, which breaks SSR/static
// prerendering. Loading it client-only sidesteps that without needing a
// "use client" boundary in every page that shows a map.
export const Map = dynamic(() => import("@/components/Map").then((mod) => mod.Map), {
  ssr: false,
});
