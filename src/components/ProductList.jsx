import ProductCard from "./ProductCard";

export default function ProductList({ products, loading }) {
  if (loading)
    return <p className="text-center text-gray-500">Loading products...</p>;
  if (products.length === 0)
    return <p className="text-center text-gray-500">No products found</p>;

  return (
    <ul className="grid grid-cols-3 gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </ul>
  );
}
