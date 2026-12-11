import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <main className="page about-page">
      <section className="about-hero">
        <p className="hero-eyebrow">My story</p>
        <h1>From military service to full-stack development</h1>
        <p>
          This capstone project is a milestone in my journey into web
          development—and a chance to put my new React skills into practice.
        </p>
        <Link className="shop-button" to="/">
          Explore my project
        </Link>
      </section>

      <section className="about-story">
        <div className="about-story-copy">
          <p className="about-eyebrow">A little about me</p>
          <h2>Military veteran. Full-stack development student.</h2>
          <p>
            My experience as a military veteran is an important part of my
            story. Now, I’m building on that experience as I learn full-stack
            development and explore a new career path in tech.
          </p>
          <p>
            FAKEES is my capstone project and an opportunity to learn React by
            building a complete storefront. I’m excited to keep learning and to
            put these skills to work in future career opportunities.
          </p>
        </div>

        <div className="about-story-panel" aria-hidden="true">
          <span>Learning by building</span>
        </div>
      </section>

      <section className="about-values">
        <p className="about-eyebrow">What this project represents</p>
        <h2>A capstone built around learning and growth</h2>

        <div className="about-values-grid">
          <article className="about-value-card">
            <span className="about-value-number">01</span>
            <h3>A new skill set</h3>
            <p>
              Learning full-stack development has given me new tools and a
              foundation for continuing to grow in tech.
            </p>
          </article>

          <article className="about-value-card">
            <span className="about-value-number">02</span>
            <h3>Learning React</h3>
            <p>
              Building this storefront has helped me put React concepts into
              practice through a hands-on project.
            </p>
          </article>

          <article className="about-value-card">
            <span className="about-value-number">03</span>
            <h3>Support from instructors</h3>
            <p>
              I’m grateful to DevPipeline and to my instructors, Michael and
              Blake, for their teaching and support along the way.
            </p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <h2>Thank you for being part of the journey.</h2>
        <p>
          This project marks an important step in my learning, and I’m looking
          forward to what comes next.
        </p>
        <Link className="shop-button" to="/">
          Explore the project
        </Link>
      </section>
    </main>
  );
}
