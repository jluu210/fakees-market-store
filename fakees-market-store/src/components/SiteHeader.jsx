import { Link } from "react-router-dom";
import Navigation from "./Navigation";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="logo" to="/">
        FAKEES
      </Link>
      <Navigation />
      <Link className="cart-link" to="/cart">
        Cart
      </Link>
    </header>
  );
}
