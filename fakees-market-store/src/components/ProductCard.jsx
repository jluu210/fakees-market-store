import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link className="product-card" to={`/products?id=${product.id}`}>
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price.toFixed(2)}</p>
    </Link>
  );
}
