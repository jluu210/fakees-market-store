import { Link } from "react-router-dom";
import Navigation from "./Navigation.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function SiteHeader() {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <Link className="logo" to="/">
        FAKEES
      </Link>
      <Navigation />
      <Link
        className="cart-link"
        to="/cart"
        aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
      >
        Cart
        {itemCount > 0 && (
          <span className="cart-count" aria-hidden="true">
            {itemCount}
          </span>
        )}
      </Link>
    </header>
  );
}
