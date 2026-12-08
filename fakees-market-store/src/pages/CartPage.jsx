import { useCart } from "../context/CartContext.jsx";
import QuantitySelector from "../components/QuantitySelector.jsx";
import BestSellerCards from "../components/BestSellerCards.jsx";
import { Link } from "react-router-dom";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, itemCount } = useCart();

  const subtotal = cartItems.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0
  );

  return (
    <main className="cart-page">
      <div className="cart-page-main">
        <section className="cart-items-panel" aria-labelledby="cart-title">
          <div className="cart-page-heading">
            <h1 id="cart-title">Shopping Cart</h1>
            {cartItems.length > 0 && <span>Price</span>}
          </div>

          {cartItems.length === 0 ? (
            <p className="cart-empty">Your cart is empty.</p>
          ) : (
            <ul className="cart-page-items">
              {cartItems.map(({ product, quantity }) => (
                <li key={product.id} className="cart-page-item">
                  <Link
                    className="product-card"
                    to={`/products?id=${product.id}`}
                  >
                    <img
                      className="cart-page-item-image"
                      src={product.image}
                      alt={product.title}
                    />
                  </Link>

                  <div className="cart-page-item-details">
                    <h2>{product.title}</h2>
                    <p className="cart-page-item-price">
                      ${product.price.toFixed(2)} each
                    </p>

                    <QuantitySelector
                      quantity={quantity}
                      label={product.title}
                      actionText="Delete"
                      onDecrease={() =>
                        updateQuantity(product.id, quantity - 1)
                      }
                      onIncrease={() =>
                        updateQuantity(product.id, quantity + 1)
                      }
                      onReset={() => removeFromCart(product.id)}
                    />
                  </div>

                  <strong className="cart-page-item-subtotal">
                    ${(product.price * quantity).toFixed(2)}
                  </strong>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section
          className="cart-recommendations"
          aria-labelledby="recommendations-title"
        >
          <h2 id="recommendations-title">Recommended for you</h2>
          <BestSellerCards />
        </section>
      </div>

      <aside className="cart-summary" aria-labelledby="cart-summary-title">
        <h2 id="cart-summary-title">Order summary</h2>
        <p>
          Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"}):
          <strong> ${subtotal.toFixed(2)}</strong>
        </p>
        <button className="checkout-button" type="button">
          Proceed to checkout
        </button>
      </aside>
    </main>
  );
}
