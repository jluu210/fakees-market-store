import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="page not-found-page">
      <h1>Page not found</h1>
      <p>Sorry, we couldn’t find that page.</p>
      <Link to="/">Back to home</Link>
    </main>
  );
}
