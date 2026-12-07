import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import QuantitySelector from "./QuantitySelector.jsx";

export default function CartDrawer({ isOpen, onClose }) {
  const { cartItems, updateQuantity, removeFromCart } = useCart();
  const subtotal = cartItems.reduce(
    (total, { product, quantity }) => total + product.price * quantity,
    0
  );

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="cart-drawer-layer">
      <button
        className="cart-drawer-overlay"
        type="button"
        aria-label="Close cart"
        onClick={onClose}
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
          <button type="button" onClick={onClose} aria-label="Close cart">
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
                  <img src={product.image} alt={product.title} />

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

        <Link className="cart-drawer-view-cart" to="/cart" onClick={onClose}>
          View cart
        </Link>
      </aside>
    </div>
  );
}
