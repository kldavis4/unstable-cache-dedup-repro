import { getCachedProduct } from "../data";

export default async function ProductPrice() {
  const product = await getCachedProduct();
  return (
    <section>
      <p>Price: ${product.price}</p>
      <p>Price fetched at: {product.timestamp}</p>
    </section>
  );
}
