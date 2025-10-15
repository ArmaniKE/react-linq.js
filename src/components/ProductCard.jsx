export default function ProductCard({ product }) {
  return (
    <li className="border rounded-xl p-3 shadow-sm hover:shadow-md transition bg-white">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 object-contain mx-auto"
      />
      <h2 className="font-semibold text-sm mt-2 line-clamp-2">
        {product.title}
      </h2>
      <p className="text-gray-500 text-xs">{product.category}</p>
      <p className="text-lg font-bold mt-1 text-blue-600">${product.price}</p>
    </li>
  );
}
