import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { getProducts, getProductById } from "../helpers/api";

import ProductDetails from "../components/ProductDetails";
import ProductGrid from "../components/ProductGrid";
import ProductSorting from "../components/ProductSorting";

export default function ProductsPage() {
  const allCategories = [
    "electronics",
    "women's clothing",
    "men's clothing",
    "jewelery",
  ];
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const location = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromUrl = params.get("category");

    if (categoryFromUrl && allCategories.includes(categoryFromUrl)) {
      setSelectedCategories([categoryFromUrl]);
    } else {
      setSelectedCategories(allCategories);
    }
  }, [location.search]);

  const [selectedCategories, setSelectedCategories] = useState(allCategories);
  const [sortBy, setSortBy] = useState("id");
  const [sortOrder, setSortOrder] = useState("ascending");

  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const product = id ? products[0] : null;

  useEffect(() => {
    setLoading(true);
    setError("");

    const request = id
      ? getProductById(id).then((item) => (item ? [item] : []))
      : getProducts();

    request
      .then(setProducts)
      .catch(() => setError("Products could not be loaded. Please try again."))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    setQuantity(1);
  }, [id]);
  const visibleProducts = useMemo(() => {
    const filtered = products.filter((item) =>
      selectedCategories.includes(item.category)
    );

    return [...filtered].sort((a, b) => {
      let comparison;

      if (sortBy === "title" || sortBy === "category") {
        comparison = a[sortBy].localeCompare(b[sortBy]);
      } else {
        comparison = a[sortBy] - b[sortBy];
      }

      return sortOrder === "ascending" ? comparison : -comparison;
    });
  }, [products, selectedCategories, sortBy, sortOrder]);

  if (loading) return <p>Loading products…</p>;
  if (error) return <p role="alert">{error}</p>;

  if (id && !product) {
    return (
      <main>
        <p>Product not found.</p>
      </main>
    );
  }

  return (
    <main>
      {product ? (
        <ProductDetails
          product={product}
          quantity={quantity}
          onDecrease={() => setQuantity((current) => Math.max(1, current - 1))}
          onIncrease={() => setQuantity((current) => current + 1)}
          onReset={() => setQuantity(1)}
        />
      ) : (
        <>
          <div className="products-layout">
            <ProductSorting
              selectedCategories={selectedCategories}
              onCategoriesChange={setSelectedCategories}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              sortOrder={sortOrder}
              onSortOrderChange={setSortOrder}
            />

            <section className="products-content">
              <h1>Products</h1>
              <ProductGrid products={visibleProducts} />
            </section>
          </div>
        </>
      )}
    </main>
  );
}
