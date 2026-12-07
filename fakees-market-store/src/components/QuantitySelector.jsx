export default function QuantitySelector({
  quantity,
  onDecrease,
  onIncrease,
  onReset,
  label = "item",
}) {
  return (
    <div className="product-cart-controls">
      <span>Quantity</span>

      <div className="quantity-controls">
        <button
          type="button"
          aria-label={`Decrease quantity of ${label}`}
          onClick={onDecrease}
        >
          −
        </button>

        <span aria-live="polite">{quantity}</span>

        <button
          type="button"
          aria-label={`Increase quantity of ${label}`}
          onClick={onIncrease}
        >
          +
        </button>

        <button
          type="button"
          className="quantity-delete"
          aria-label={`Remove ${label} from cart`}
          onClick={onReset}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
