import { useEffect, useState } from "react";
import axios from "axios";
import FilterPanel from "./components/FilterPanel";
import ProductList from "./components/ProductList";
import useFilteredProducts from "./hooks/useFilteredProducts";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState(() => {
    const saved = localStorage.getItem("filters");
    return saved
      ? JSON.parse(saved)
      : {
          search: "",
          category: "",
          sort: "",
          minPrice: "",
          maxPrice: "",
        };
  });

  useEffect(() => {
    localStorage.setItem("filters", JSON.stringify(filters));
  }, [filters]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          "https://arman-production.up.railway.app/products"
        );
        console.log(res.data);
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useFilteredProducts(products, filters);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-10">
      <div className="bg-white shadow-xl rounded-2xl p-6 max-w-4xl">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Online Shop
        </h1>

        <FilterPanel
          filters={filters}
          setFilters={setFilters}
          products={products}
        />
        {error && <div className="text-red-500 text-center mb-4">{error}</div>}

        <ProductList products={filteredProducts} loading={loading} />
      </div>
    </div>
  );
}
