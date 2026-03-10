import { getCachedProduct } from "../data";

export default async function ProductSidebar() {
  const product = await getCachedProduct();
  return (
    <aside>
      <h3>Sidebar: {product.name}</h3>
      <p>Sidebar fetched at: {product.timestamp}</p>
    </aside>
  );
}
