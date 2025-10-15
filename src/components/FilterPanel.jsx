import Enumerable from "linq";

export default function FilterPanel({ filters, setFilters, products }) {
  const { search, category, sort, minPrice, maxPrice } = filters;

  const update = (field, value) =>
    setFilters((f) => ({ ...f, [field]: value }));

  const resetFilters = () => {
    setFilters({
      search: "",
      category: "",
      sort: "",
      minPrice: "",
      maxPrice: "",
    });
    localStorage.clear();
  };

  return (
    <div className="gap-3 mb-5 flex justify-between">
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => update("search", e.target.value)}
        className="border p-2 rounded-md"
      />

      <select
        value={category}
        onChange={(e) => update("category", e.target.value)}
        className="border p-2 rounded-md"
      >
        <option value="">All Categories</option>
        {Enumerable.from(products)
          .select((p) => p.category)
          .distinct()
          .toArray()
          .map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
      </select>

      <select
        value={sort}
        onChange={(e) => update("sort", e.target.value)}
        className="border p-2 rounded-md"
      >
        <option value="">No Sort</option>
        <option value="asc">Price: Low → High</option>
        <option value="desc">Price: High → Low</option>
      </select>

      <input
        type="number"
        placeholder="Min $"
        value={minPrice}
        onChange={(e) => update("minPrice", e.target.value)}
        className="border p-2 rounded-md w-24"
      />

      <input
        type="number"
        placeholder="Max $"
        value={maxPrice}
        onChange={(e) => update("maxPrice", e.target.value)}
        className="border p-2 rounded-md w-24"
      />

      <button
        onClick={resetFilters}
        className="bg-gray-200 px-3 py-2 rounded-md hover:bg-gray-300 transition"
      >
        Reset
      </button>
    </div>
  );
}
