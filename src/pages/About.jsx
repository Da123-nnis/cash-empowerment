import { Link } from "react-router-dom";

function About() {
  return (
    <main className="inner-page">

      {/* HERO */}
      <section className="inner-hero about-hero">
        <div className="inner-hero-container">

          <span className="inner-eyebrow">ABOUT US</span>

          <h1>
            Empowering People.
            <br />
            Strengthening Communities.
          </h1>

          <p>
            Cash Empowerment Association is committed to supporting
            individuals, families, and communities through assistance,
            empowerment, and community-focused initiatives.
          </p>

        </div>
      </section>


      {/* WHO WE ARE */}
      <section className="about-page-section">
        <div className="about-page-container">

          <div className="about-page-heading">
            <span className="section-eyebrow">
              WHO WE ARE
            </span>

            <h2>
              Working together to help people
              build better futures.
            </h2>
          </div>

          <div className="about-page-content">

            <p>
              Cash Empowerment Association is a community-focused
              organization committed to helping people in need and
              supporting initiatives that improve lives.
            </p>

            <p>
              Our activities include community assistance, women
              empowerment, support for vulnerable children, hunger
              and feeding support, hospital bill assistance,
              prison support, and helping people establish themselves.
            </p>

            <p>
              We believe that meaningful support can help individuals
              and communities move toward a better and more sustainable
              future.
            </p>

          </div>

        </div>
      </section>


      {/* PURPOSE */}
      <section className="purpose-section">
        <div className="purpose-container">

          <div className="purpose-intro">
            <span className="section-eyebrow">
              OUR PURPOSE
            </span>

            <h2>
              Support that reaches
              people where it matters.
            </h2>
          </div>

          <div className="purpose-card">

            <div className="purpose-card-top">
              <span>01</span>
              <span>OUR COMMITMENT</span>
            </div>

            <p>
              Our purpose is to provide accessible and sustainable
              assistance to individuals and communities, while
              supporting people facing difficult circumstances.
            </p>

            <div className="purpose-line" />

            <div className="purpose-tags">
              <span>Community Assistance</span>
              <span>Empowerment</span>
              <span>Support</span>
              <span>Outreach</span>
            </div>

          </div>

        </div>
      </section>


      {/* MISSION & VISION */}
      <section className="about-mission-section">
        <div className="about-mission-container">

          <div className="mission-card">

            <div className="mission-card-number">
              01
            </div>

            <span className="section-eyebrow">
              OUR MISSION
            </span>

            <h2>
              Empowering people and
              strengthening communities.
            </h2>

            <p>
              To provide accessible and sustainable assistance
              to people in need while supporting initiatives that
              contribute to community well-being and better futures.
            </p>

          </div>


          <div className="mission-card mission-card-dark">

            <div className="mission-card-number">
              02
            </div>

            <span className="section-eyebrow">
              OUR VISION
            </span>

            <h2>
              Building a future where
              support is accessible.
            </h2>

            <p>
              To become a leading assisting partner by making
              meaningful support accessible to people and
              communities in need.
            </p>

          </div>

        </div>
      </section>


      {/* WHAT WE STAND FOR */}
      <section className="about-values-section">

        <div className="about-values-header">

          <div>
            <span className="section-eyebrow">
              WHAT WE STAND FOR
            </span>

            <h2>
              Principles that guide
              our work.
            </h2>
          </div>

          <p>
            These themes reflect the focus of our work and the
            way we seek to serve individuals and communities.
          </p>

        </div>


        <div className="about-values-container">

          <div className="about-value-card">
            <div className="about-value-number">
              01
            </div>

            <h3>Community</h3>

            <p>
              Supporting people and communities through meaningful
              assistance, outreach, and practical support.
            </p>
          </div>


          <div className="about-value-card">
            <div className="about-value-number">
              02
            </div>

            <h3>Empowerment</h3>

            <p>
              Helping individuals gain the support and opportunities
              they need to establish themselves.
            </p>
          </div>


          <div className="about-value-card">
            <div className="about-value-number">
              03
            </div>

            <h3>Compassion</h3>

            <p>
              Responding to people facing difficult circumstances
              with care, dignity, and support.
            </p>
          </div>

        </div>

      </section>


      {/* AREAS OF SUPPORT */}
      <section className="about-support-section">

        <div className="about-support-container">

          <div className="about-support-heading">

            <span className="section-eyebrow">
              AREAS OF SUPPORT
            </span>

            <h2>
              Supporting people
              in different ways.
            </h2>

          </div>


          <div className="about-support-list">

            <div className="support-list-item">
              <span>01</span>
              <strong>Vulnerable Children</strong>
              <p>
                Supporting children who need care and assistance.
              </p>
            </div>

            <div className="support-list-item">
              <span>02</span>
              <strong>Women Empowerment</strong>
              <p>
                Supporting women as they work toward greater
                independence and opportunity.
              </p>
            </div>

            <div className="support-list-item">
              <span>03</span>
              <strong>Hunger & Feeding Support</strong>
              <p>
                Community-focused support for people facing hunger.
              </p>
            </div>

            <div className="support-list-item">
              <span>04</span>
              <strong>Hospital Bill Assistance</strong>
              <p>
                Helping people facing challenges with hospital bills.
              </p>
            </div>

            <div className="support-list-item">
              <span>05</span>
              <strong>Homeless Support</strong>
              <p>
                Extending support to people experiencing homelessness.
              </p>
            </div>

            <div className="support-list-item">
              <span>06</span>
              <strong>Community Empowerment</strong>
              <p>
                Helping people establish themselves and improve
                their circumstances.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="about-cta-section">

        <div className="about-cta-container">

          <div>
            <span>NKABOM NA 3YƐ</span>

            <h2>
              Together, we can make a difference.
            </h2>
          </div>

          <Link
            to="/get-involved"
            className="about-cta-button"
          >
            Get Involved →
          </Link>

        </div>

      </section>

    </main>
  );
}

export default About;