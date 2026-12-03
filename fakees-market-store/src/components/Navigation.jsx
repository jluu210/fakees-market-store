import { Link } from "react-router-dom";

export default function Navigation() {
  return (
    <nav className="site-navigation" aria-label="Main navigation">
      <Link to="/">Home</Link>
      <Link to="/products">Shop</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
