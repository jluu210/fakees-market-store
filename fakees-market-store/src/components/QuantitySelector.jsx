export default function QuantitySelector({
  quantity,
  onDecrease,
  onIncrease,
  onReset,
}) {
  return (
    <div className="product-cart-controls">
      <span>Quantity</span>

      <div className="quantity-controls">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={onDecrease}
        >
          −
        </button>

        <span aria-live="polite">{quantity}</span>

        <button
          type="button"
          aria-label="Increase quantity"
          onClick={onIncrease}
        >
          +
        </button>

        <button
          type="button"
          className="quantity-delete"
          aria-label="Reset quantity"
          onClick={onReset}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
