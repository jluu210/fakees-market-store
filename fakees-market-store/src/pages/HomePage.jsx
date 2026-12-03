import { useEffect, useState } from "react";
import { getProducts } from "../helpers/api";
import { Link } from "react-router-dom";

import Navigation from "../components/Navigation";
import ProductCard from "../components/ProductCard";
import AnnouncementBanner from "../components/AnnouncementBanner";
import CategoryLinks from "../components/CategoryLinks";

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
      <AnnouncementBanner text={"Free shipping on orders over $50"} />

      <header className="site-header">
        <Link className="logo" to="/">
          FAKEES
        </Link>
        <Navigation />
        <Link className="cart-link" to="/cart">
          Cart
        </Link>
      </header>

      <CategoryLinks />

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

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
