import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import QuantitySelector from "./QuantitySelector.jsx";

export default function CartDrawer() {
  const { cartItems, updateQuantity, removeFromCart, isCartOpen, closeCart } =
    useCart();
  const subtotal = cartItems.reduce(
    (total, { product, quantity }) => total + product.price * quantity,
    0
  );

  if (!isCartOpen) return null;

  return (
    <div className="cart-drawer-layer">
      <button
        className="cart-drawer-overlay"
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
      />

      <aside
        id="cart-drawer"
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <div className="cart-drawer-header">
          <h2 id="cart-drawer-title">Your cart</h2>
          <button type="button" onClick={closeCart} aria-label="Close cart">
            ×
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul className="cart-drawer-items">
            {cartItems.map(({ product, quantity }) => (
              <li key={product.id} className="cart-drawer-item">
                <div className="cart-mini-card">
                  <Link
                    className="product-card"
                    to={`/products?id=${product.id}`}
                    onClick={closeCart}
                  >
                    <img src={product.image} alt={product.title} />
                  </Link>
                  <div className="cart-mini-card-details">
                    <h3>{product.title}</h3>
                    <p>${product.price.toFixed(2)} each</p>
                    <p>
                      Item subtotal: ${(product.price * quantity).toFixed(2)}
                    </p>
                  </div>
                </div>

                <QuantitySelector
                  quantity={quantity}
                  label={product.title}
                  actionText="Delete"
                  onDecrease={() => updateQuantity(product.id, quantity - 1)}
                  onIncrease={() => updateQuantity(product.id, quantity + 1)}
                  onReset={() => removeFromCart(product.id)}
                />
              </li>
            ))}
          </ul>
        )}

        <div className="cart-drawer-subtotal">
          <span>Subtotal</span>
          <strong>${subtotal.toFixed(2)}</strong>
        </div>

        <Link
          className="cart-drawer-view-cart"
          to="/cart"
          onClick={() => {
            closeCart();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          View cart
        </Link>
      </aside>
    </div>
  );
}
