import { useMemo } from "react";
import Enumerable from "linq";

export default function useFilteredProducts(products, filters) {
  const { search, category, sort, minPrice, maxPrice } = filters;

  return useMemo(() => {
    let query = Enumerable.from(products)
      .where((p) => p.title.toLowerCase().includes(search.toLowerCase()))
      .where((p) => !category || p.category === category)
      .where(
        (p) =>
          (!minPrice || p.price >= parseFloat(minPrice)) &&
          (!maxPrice || p.price <= parseFloat(maxPrice))
      );

    if (sort === "asc") query = query.orderBy((p) => p.price);
    if (sort === "desc") query = query.orderByDescending((p) => p.price);

    return query.toArray();
  }, [products, search, category, sort, minPrice, maxPrice]);
}
