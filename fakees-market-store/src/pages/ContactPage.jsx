import { useState } from "react";
import { Link } from "react-router-dom";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="page contact-page">
      {submitted ? (
        <div className="deal-toast" role="status" aria-live="polite">
          <p>Your message has been submitted.</p>
          <Link to="/">Go back home</Link>
        </div>
      ) : (
        <>
          <h1>Contact</h1>
          <p>Have a question? Get in touch with us.</p>
          <p className="required-note">Fields marked * are required.</p>

          <div className="form-card">
            <form onSubmit={handleSubmit}>
              <label htmlFor="contact-first-name">
                First Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-first-name"
                name="firstName"
                type="text"
                autoComplete="given-name"
                required
              />

              <label htmlFor="contact-last-name">
                Last Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-last-name"
                name="lastName"
                type="text"
                autoComplete="family-name"
                required
              />

              <label htmlFor="contact-email">
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />

              <label htmlFor="contact-message">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea id="contact-message" name="message" rows="5" required />

              <div className="form-actions">
                <button type="reset" className="reset-button">
                  Reset
                </button>
                <button type="submit">Send message</button>
              </div>

              <p>
                This is a school project. Your information is not saved or
                stored anywhere.
              </p>
            </form>
          </div>
        </>
      )}
    </main>
  );
}
