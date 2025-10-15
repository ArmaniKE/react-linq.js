import { useEffect, useState } from "react";
import axios from "axios";
import FilterPanel from "./components/FilterPanel";
import ProductList from "./components/ProductList";
import useFilteredProducts from "./hooks/useFilteredProducts";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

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
    axios.get("https://fakestoreapi.com/products").then((res) => {
      setProducts(res.data);
      setLoading(false);
    });
  }, []);

  const filteredProducts = useFilteredProducts(products, filters);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-10">
      <div className="bg-white shadow-xl rounded-2xl p-6 max-w-4xl">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Product Filter (React + LINQ.js)
        </h1>

        <FilterPanel
          filters={filters}
          setFilters={setFilters}
          products={products}
        />

        <ProductList products={filteredProducts} loading={loading} />
      </div>
    </div>
  );
}
