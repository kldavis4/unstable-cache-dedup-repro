import { getCachedProduct } from "../data";

export default async function ProductFooter() {
  const product = await getCachedProduct();
  return (
    <footer>
      <p>Footer: {product.name} - ${product.price}</p>
      <p>Footer fetched at: {product.timestamp}</p>
    </footer>
  );
}
