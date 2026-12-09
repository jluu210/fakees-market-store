import { Link } from "react-router-dom";

export default function Navigation() {
  return (
    <nav className="site-navigation" aria-label="Main navigation">
      <Link to="/deal">Deals</Link>
      <Link to="/products">Gifts</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
