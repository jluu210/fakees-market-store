export default function Rating({ value = 0 }) {
  const fullStars = Math.round(value);

  return (
    <span
      className="rating"
      role="img"
      aria-label={`Rated ${value} out of 5 stars`}
    >
      {"★".repeat(fullStars)}
      {"☆".repeat(5 - fullStars)}
    </span>
  );
}
