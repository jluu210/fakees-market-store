import { Link } from "react-router-dom";
import AnnouncementBanner from "../components/AnnouncementBanner";
import SiteHeader from "../components/SiteHeader";

export default function AboutPage() {
  return (
    <main className="page about-page">
      <AnnouncementBanner />
      <SiteHeader />

      <section className="about-hero">
        <p className="hero-eyebrow">Our story</p>
        <h1>Thoughtful finds for everyday living</h1>
        <p>
          We believe the things you bring into your life should be useful,
          well-chosen, and a pleasure to own.
        </p>
        <Link className="shop-button" to="/products">
          Explore the shop
        </Link>
      </section>

      <section className="about-story">
        <div className="about-story-copy">
          <p className="about-eyebrow">A little about us</p>
          <h2>Good products. A better way to shop.</h2>
          <p>
            Our store brings together a considered selection of products for
            everyday life. We focus on making it easy to discover something
            useful, find details that help you choose, and enjoy a
            straightforward shopping experience.
          </p>
          <p>
            Whether you’re looking for something practical or simply browsing,
            we’re glad you’re here.
          </p>
        </div>

        <div className="about-story-panel" aria-hidden="true">
          <span>Made for everyday</span>
        </div>
      </section>

      <section className="about-values">
        <p className="about-eyebrow">What matters to us</p>
        <h2>A thoughtful experience, from browse to checkout</h2>

        <div className="about-values-grid">
          <article className="about-value-card">
            <span className="about-value-number">01</span>
            <h3>Careful selection</h3>
            <p>A curated range that makes discovering products feel simple.</p>
          </article>

          <article className="about-value-card">
            <span className="about-value-number">02</span>
            <h3>Clear details</h3>
            <p>Product information to help you make a confident choice.</p>
          </article>

          <article className="about-value-card">
            <span className="about-value-number">03</span>
            <h3>Everyday usefulness</h3>
            <p>Products chosen with real, day-to-day needs in mind.</p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <h2>Find something you’ll love.</h2>
        <p>Take a look through the collection and see what catches your eye.</p>
        <Link className="shop-button" to="/products">
          Shop all products
        </Link>
      </section>
    </main>
  );
}
