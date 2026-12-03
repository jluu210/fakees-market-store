import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getProducts, getProductsByCategory } from "../helpers/api";

import Navigation from "../components/Navigation";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();

  const category = new URLSearchParams(location.search).get("category");

  useEffect(() => {
    setLoading(true);
    setError("");

    const request = category ? getProductsByCategory(category) : getProducts();

    request
      .then(setProducts)
      .catch(() => setError("Products could not be loaded. Please try again."))
      .finally(() => setLoading(false));
  }, [category]);

  if (loading) return <p>Loading products…</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <main>
      <Navigation />
      <h1>{category ? `Products: ${category}` : "Products"}</h1>
      <ul className="product-grid">
        {products.map((product) => (
          <li className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h2>{product.title}</h2>
            <p>${product.price.toFixed(2)}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
