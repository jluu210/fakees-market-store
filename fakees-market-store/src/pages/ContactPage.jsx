export default function ContactPage() {
  return (
    <main className="page contact-page">
      <h1>Contact</h1>
      <p>Have a question? Get in touch with us.</p>

      <div className="form-card">
        <form>
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" />

          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="5" />

          <button type="submit">Send message</button>
        </form>
      </div>
    </main>
  );
}
