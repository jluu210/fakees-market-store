import { useCart } from "../context/CartContext";
import QuantitySelector from "../components/QuantitySelector";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <main>
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cartItems.map(({ product, quantity }) => (
              <li key={product.id}>
                <img src={product.image} alt={product.title} width="80" />

                <h2>{product.title}</h2>
                <p>${product.price.toFixed(2)} each</p>

                <QuantitySelector
                  quantity={quantity}
                  onDecrease={() => updateQuantity(product.id, quantity - 1)}
                  onIncrease={() => updateQuantity(product.id, quantity + 1)}
                  onReset={() => updateQuantity(product.id, 1)}
                />

                <p>Subtotal: ${(product.price * quantity).toFixed(2)}</p>

                <button
                  type="button"
                  onClick={() => removeFromCart(product.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <p>Total: ${total.toFixed(2)}</p>
        </>
      )}
    </main>
  );
}
