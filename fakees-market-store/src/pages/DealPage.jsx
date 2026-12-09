import { useState } from "react";
import { Link } from "react-router-dom";

export default function DealPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="deal-page">
      {submitted ? (
        <Link className="deal-toast" role="status" aria-live="polite" to="/">
          <p>Your email has been submitted.</p>
          <p>Press to go back home.</p>
        </Link>
      ) : (
        <section className="deal-card" aria-labelledby="deal-heading">
          <p className="deal-eyebrow">Stay in the loop</p>

          <h1 id="deal-heading">Get deals in your inbox</h1>

          <p className="deal-description">
            Sign up for email notifications about special deals and new
            arrivals.
          </p>

          <form className="deal-form" onSubmit={handleSubmit}>
            <label htmlFor="deal-email">Email address</label>

            <input
              id="deal-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />

            <button type="submit">Sign me up</button>
          </form>

          <p className="deal-note">
            This school project does not store or send anything to your email
            address.
          </p>
        </section>
      )}
    </main>
  );
}
