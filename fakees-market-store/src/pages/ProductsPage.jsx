import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  getProducts,
  getProductsByCategory,
  getProductById,
} from "../helpers/api";

import SiteHeader from "../components/SiteHeader";
import AnnouncementBanner from "../components/AnnouncementBanner";
import ProductCard from "../components/ProductCard";
import ProductDetails from "../components/ProductDetails";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const category = params.get("category");
  const id = params.get("id");
  const product = id ? products[0] : null;

  useEffect(() => {
    setLoading(true);
    setError("");

    const request = id
      ? getProductById(id).then((item) => (item ? [item] : []))
      : category
        ? getProductsByCategory(category)
        : getProducts();

    request
      .then(setProducts)
      .catch(() => setError("Products could not be loaded. Please try again."))
      .finally(() => setLoading(false));
  }, [id, category]);

  useEffect(() => {
    setQuantity(1);
  }, [id]);

  if (loading) return <p>Loading products…</p>;
  if (error) return <p role="alert">{error}</p>;

  if (id && !product) {
    return (
      <main>
        <AnnouncementBanner />
        <SiteHeader />
        <p>Product not found.</p>
      </main>
    );
  }

  return (
    <main>
      <AnnouncementBanner />
      <SiteHeader />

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
          <h1>{category ? `Products: ${category}` : "Products"}</h1>
          <ul className="product-grid">
            {products.map((item) => (
              <li key={item.id}>
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
