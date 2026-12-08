import Rating from "./Rating";
import QuantitySelector from "./QuantitySelector";
import { useCart } from "../context/CartContext";

export default function ProductDetails({
  product,
  quantity,
  onDecrease,
  onIncrease,
  onReset,
}) {
  const { addToCart, openCart } = useCart();

  function handleAddToCart() {
    addToCart(product, quantity);
    openCart();
  }

  return (
    <section className="product-detail" aria-labelledby="product-title">
      <div className="product-detail-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-detail-info">
        <p className="product-category">{product.category}</p>
        <h1 id="product-title">{product.title}</h1>

        <p className="product-detail-price">${product.price.toFixed(2)}</p>

        <div className="product-rating">
          <Rating value={product.rating?.rate ?? 0} />
          <span>
            {product.rating?.rate ?? "No"} rating
            {product.rating?.count != null &&
              ` · ${product.rating.count} ratings`}
          </span>
        </div>

        <p className="product-description">{product.description}</p>

        <QuantitySelector
          quantity={quantity}
          label={product.title}
          actionText="Reset"
          onDecrease={onDecrease}
          onIncrease={onIncrease}
          onReset={onReset}
        />

        <button
          type="button"
          className="add-to-cart-button"
          onClick={handleAddToCart}
        >
          Add to cart
        </button>
      </div>
    </section>
  );
}
