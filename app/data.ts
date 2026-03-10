import { unstable_cache } from "next/cache";

// Simulate a slow data fetch — the kind of thing you'd wrap in unstable_cache
async function fetchProductData(): Promise<{
  name: string;
  price: number;
  timestamp: string;
}> {
  // Simulate a 100ms external API call
  await new Promise((r) => setTimeout(r, 100));
  return {
    name: "Widget Pro",
    price: 49.99,
    timestamp: new Date().toISOString(),
  };
}

// Single unstable_cache wrapper with a fixed key.
// Multiple Server Components will all call this same function,
// producing redundant GET+SET operations to the suspense cache.
export const getCachedProduct = unstable_cache(
  fetchProductData,
  ["shared-product-data"],
  { revalidate: 30, tags: ["product"] }
);
