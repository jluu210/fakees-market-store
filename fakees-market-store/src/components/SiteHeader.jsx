import { useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "./Navigation.jsx";
import CartDrawer from "./CartDrawer.jsx";
import { useCart } from "../context/CartContext.jsx";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";

export default function SiteHeader() {
  const { itemCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <Link className="logo" to="/">
          FAKEES
        </Link>

        <Navigation />

        <button
          className="cart-link"
          type="button"
          aria-label={`Open cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
          aria-expanded={isCartOpen}
          aria-controls="cart-drawer"
          onClick={() => setIsCartOpen(true)}
        >
          <FontAwesomeIcon icon={faCartShopping} aria-hidden="true" />
          {itemCount > 0 && (
            <span className="cart-count" aria-hidden="true">
              ({itemCount})
            </span>
          )}
        </button>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
