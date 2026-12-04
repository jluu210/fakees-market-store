import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBestSellers } from "../helpers/api";
import Rating from "./Rating";

export default function BestSellerCards() {
  const [bestsellers, setBestSellers] = useState([]);

  useEffect(() => {
    getBestSellers()
      .then(setBestSellers)
      .catch((error) => console.error("Could not load best sellers:", error));
  }, []);

  return (
    <section className="bestsellers" aria-label="Best sellers">
      {bestsellers.map((product) => (
        <Link
          className="bestseller-card"
          key={product.id}
          to={`/products?id=${product.id}`}
        >
          <img src={product.image} alt={product.title} />
          <div className="bestseller-details">
            <span>{product.title}</span>
            <span>${product.price.toFixed(2)}</span>
            <Rating value={product.rating?.rate} />
          </div>
        </Link>
      ))}
    </section>
  );
}
