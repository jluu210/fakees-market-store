import { useState } from "react";
import { Link } from "react-router-dom";
import GiftCart from "../assets/GiftCart.svg";

//future gift cards
const giftCards = [
  {
    id: 25,
    title: "$25 Gift Card",
    price: 25,
    description: "A FAKEES gift card worth $25.",
    category: "gift cards",
    image: GiftCart,
    rating: { rate: 5, count: 1 },
  },
  {
    id: 50,
    title: "$50 Gift Card",
    price: 50,
    description: "A FAKEES gift card worth $50.",
    category: "gift cards",
    image: GiftCart,
    rating: { rate: 5, count: 1 },
  },
  {
    id: 100,
    title: "$100 Gift Card",
    price: 100,
    description: "A FAKEES gift card worth $100.",
    category: "gift cards",
    image: GiftCart,
    rating: { rate: 5, count: 1 },
  },
];

export default function GiftsPage() {
  const [addedGift, setAddedGift] = useState(null);

  function handleAddToCart(giftCard) {
    setAddedGift(giftCard);
  }

  return (
    <main className="gifts-page">
      {addedGift ? (
        <div className="deal-toast" role="status" aria-live="polite">
          <p>
            {addedGift.title} Added card but this feature has not been
            implemented.
          </p>
          <Link to="/products">Continue shopping</Link>
        </div>
      ) : (
        <>
          <section className="gifts-page__intro">
            <p className="gifts-page__eyebrow">A little something special</p>
            <h1>Gift Cards</h1>
            <p>
              Let them choose something they love. Pick a gift card amount
              below.
            </p>
          </section>

          <section className="gifts-page__grid" aria-label="Gift card amounts">
            {giftCards.map((giftCard) => (
              <article className="gift-card" key={giftCard.id}>
                <div className="gift-card__art" aria-hidden="true">
                  <span>FAKEES</span>
                  <strong>${giftCard.price}</strong>
                </div>

                <div className="gift-card__details">
                  <h2>{giftCard.title}</h2>
                  <p>${giftCard.price.toFixed(2)}</p>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(giftCard)}
                    aria-label={`Add ${giftCard.title} to cart`}
                  >
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  );
}
