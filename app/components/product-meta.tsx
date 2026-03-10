import { getCachedProduct } from "../data";

export default async function ProductMeta() {
  const product = await getCachedProduct();
  return (
    <div>
      <p>Meta: {product.name}</p>
      <p>Meta fetched at: {product.timestamp}</p>
    </div>
  );
}
