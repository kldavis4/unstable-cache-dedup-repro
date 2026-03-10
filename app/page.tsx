import { Suspense } from "react";
import ProductHero from "./components/product-hero";
import ProductPrice from "./components/product-price";
import ProductSidebar from "./components/product-sidebar";
import ProductFooter from "./components/product-footer";
import ProductMeta from "./components/product-meta";
import ProductBadge from "./components/product-badge";
import { getCachedProduct } from "./data";

// Additional inline async components that also call the same cache key.
// Each Suspense boundary creates independent parallel rendering,
// and each independently calls unstable_cache → GET + SET to suspense-cache-api.

async function InlineA() {
  const p = await getCachedProduct();
  return <p>Inline A: {p.timestamp}</p>;
}

async function InlineB() {
  const p = await getCachedProduct();
  return <p>Inline B: {p.timestamp}</p>;
}

async function InlineC() {
  const p = await getCachedProduct();
  return <p>Inline C: {p.timestamp}</p>;
}

async function InlineD() {
  const p = await getCachedProduct();
  return <p>Inline D: {p.timestamp}</p>;
}

async function InlineE() {
  const p = await getCachedProduct();
  return <p>Inline E: {p.timestamp}</p>;
}

async function InlineF() {
  const p = await getCachedProduct();
  return <p>Inline F: {p.timestamp}</p>;
}

// This page has 12 independent async Server Components all calling
// getCachedProduct() — the same unstable_cache key. Each will independently
// issue a GET to the suspense cache, and if the cache is being populated,
// each will also issue a SET. This reproduces the 12x duplication pattern
// observed in production.
export default function Page() {
  return (
    <main>
      <h1>unstable_cache dedup reproduction</h1>
      <p>
        This page has 12 parallel Server Components all calling the same
        unstable_cache key. Deploy to Vercel and observe suspense-cache-api
        logs to see redundant GET+SET operations.
      </p>

      <Suspense fallback={<p>Loading hero...</p>}>
        <ProductHero />
      </Suspense>

      <Suspense fallback={<p>Loading price...</p>}>
        <ProductPrice />
      </Suspense>

      <Suspense fallback={<p>Loading sidebar...</p>}>
        <ProductSidebar />
      </Suspense>

      <Suspense fallback={<p>Loading footer...</p>}>
        <ProductFooter />
      </Suspense>

      <Suspense fallback={<p>Loading meta...</p>}>
        <ProductMeta />
      </Suspense>

      <Suspense fallback={<p>Loading badge...</p>}>
        <ProductBadge />
      </Suspense>

      <Suspense fallback={<p>Loading A...</p>}>
        <InlineA />
      </Suspense>

      <Suspense fallback={<p>Loading B...</p>}>
        <InlineB />
      </Suspense>

      <Suspense fallback={<p>Loading C...</p>}>
        <InlineC />
      </Suspense>

      <Suspense fallback={<p>Loading D...</p>}>
        <InlineD />
      </Suspense>

      <Suspense fallback={<p>Loading E...</p>}>
        <InlineE />
      </Suspense>

      <Suspense fallback={<p>Loading F...</p>}>
        <InlineF />
      </Suspense>
    </main>
  );
}

// ISR: revalidate every 30 seconds to trigger background_func rerenders
export const revalidate = 30;
