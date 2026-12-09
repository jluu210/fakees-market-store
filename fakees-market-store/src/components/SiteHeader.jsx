import { useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "./Navigation.jsx";
import CategoryLinks from "./CategoryLinks.jsx";
import { useCart } from "../context/CartContext.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import fakeesLogo from "../assets/fakees-logo.png";

export default function SiteHeader() {
  const { itemCount, openCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <button
          className="menu-toggle"
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
        </button>

        <Link className="logo" to="/" onClick={() => setIsMenuOpen(false)}>
          <img src={fakeesLogo} alt="FAKEES" />
        </Link>

        <div className="desktop-navigation">
          <Navigation />
        </div>

        <button
          className="cart-link"
          type="button"
          aria-label={`Open cart, ${itemCount} ${
            itemCount === 1 ? "item" : "items"
          }`}
          onClick={openCart}
        >
          <FontAwesomeIcon icon={faCartShopping} aria-hidden="true" />
          {itemCount > 0 && (
            <span className="cart-count" aria-hidden="true">
              ({itemCount})
            </span>
          )}
        </button>
      </header>
      <div
        id="mobile-navigation"
        className={`mobile-navigation${isMenuOpen ? " is-open" : ""}`}
        hidden={!isMenuOpen}
      >
        <Navigation />
        <CategoryLinks />
      </div>

      <div className="desktop-category-links">
        <CategoryLinks />
      </div>
    </>
  );
}
