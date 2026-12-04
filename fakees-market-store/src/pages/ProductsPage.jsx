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
import Rating from "../components/Rating";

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
        <section className="product-detail" aria-labelledby="product-title">
          <div className="product-detail-image">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="product-detail-info">
            <p className="product-category">{product.category}</p>
            <h1 id="product-title">{product.title}</h1>

            <p className="product-detail-price">${product.price.toFixed(2)}</p>

            <div className="product-rating">
              <Rating value={product.rating?.rate ?? 0} />
              <span>
                {product.rating?.rate ?? "No"} rating
                {product.rating?.count != null &&
                  ` · ${product.rating.count} ratings`}
              </span>
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-cart-controls">
              <span>Quantity</span>
              <div className="quantity-controls">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                >
                  −
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((current) => current + 1)}
                >
                  +
                </button>
                <button
                  type="button"
                  className="quantity-delete"
                  aria-label="Reset quantity"
                  onClick={() => setQuantity(1)}
                >
                  Delete
                </button>
              </div>
            </div>

            <button type="button" className="add-to-cart-button">
              Add to cart
            </button>
          </div>
        </section>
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
