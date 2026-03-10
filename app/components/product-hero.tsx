import { getCachedProduct } from "../data";

export default async function ProductHero() {
  const product = await getCachedProduct();
  return (
    <section>
      <h1>{product.name}</h1>
      <p>Hero fetched at: {product.timestamp}</p>
    </section>
  );
}
