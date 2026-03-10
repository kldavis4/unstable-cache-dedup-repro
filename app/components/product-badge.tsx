import { getCachedProduct } from "../data";

export default async function ProductBadge() {
  const product = await getCachedProduct();
  return (
    <span>
      Badge: {product.name} (${product.price}) - fetched at:{" "}
      {product.timestamp}
    </span>
  );
}
