import { useEffect, useState } from "react";
import { getProducts } from "../helpers/api";
import { Link } from "react-router-dom";

import CategoryLinks from "../components/CategoryLinks";
import BestSellersCards from "../components/BestSellerCards";
import ProductGrid from "../components/ProductGrid";

const categories = ["Casual", "Compression", "Sport", "Dress"];

export default function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data.slice(0, 4)))
      .catch((error) => console.error("Could not load products:", error));
  }, []);

  return (
    <main className="home-page">
      <CategoryLinks />
      <div className="high-rated">
        <BestSellersCards />
      </div>

      <section className="hero">
        <p className="hero-eyebrow">The new season is here</p>
        <h1>Find your everyday favorites</h1>
        <p>Comfortable styles for wherever the day takes you.</p>
        <Link className="shop-button" to="/products">
          Shop all products
        </Link>
      </section>

      <section className="categories">
        <h2>Shop by style</h2>
        <div className="category-grid">
          {categories.map((category, index) => (
            <a
              className={`category-card category-card--${index + 1}`}
              href="/products"
              key={category}
            >
              <span>{category}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="featured">
        <h2>Featured products</h2>
        <ProductGrid products={products} />
      </section>
    </main>
  );
}
