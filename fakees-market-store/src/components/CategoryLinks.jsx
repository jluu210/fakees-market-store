import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../helpers/api";

export default function CategoryLinks() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((error) => console.error("Could not load categories:", error));
  }, []);

  return (
    <nav className="category-links" aria-label="Shop by category">
      {categories.map((category) => (
        <Link
          key={category}
          to={`/products?category=${encodeURIComponent(category)}`}
        >
          {category}
        </Link>
      ))}
    </nav>
  );
}
