import { Link } from "react-router-dom";

function Contact() {
  return (
    <main className="inner-page">

      {/* HERO */}
      <section className="contact-hero">

        <div className="contact-hero-ring" />

        <div className="contact-hero-container">

          <div className="contact-hero-copy">
            <span className="inner-eyebrow">
              CONTACT US
            </span>

            <h1>
              Let's Start
              <br />
              <span>A Conversation.</span>
            </h1>

            <p>
              Whether you need assistance, want to support our
              work, or simply want to learn more about Cash
              Empowerment Association, we'd love to hear from you.
            </p>
          </div>

          <div className="contact-hero-mark">
            <span>NKABOM</span>
            <strong>
              NA
              <br />
              3YƐ
            </strong>
          </div>

        </div>
      </section>


      {/* CONTACT DETAILS */}
      <section className="contact-details-section">

        <div className="contact-details-container">

          <div className="contact-details-number">
            01
          </div>

          <div className="contact-details-heading">
            <span className="section-eyebrow">
              GET IN TOUCH
            </span>

            <h2>
              We're here
              to connect.
            </h2>
          </div>

          <div className="contact-details-copy">

            <div className="contact-detail-item">
              <span>PHONE / WHATSAPP</span>

              <a href="tel:0544180001">
                054 418 0001
              </a>
            </div>

            <div className="contact-detail-item">
              <span>LOCATION</span>

              <strong>
                Ashongman Estate
              </strong>
            </div>

            <div className="contact-detail-item">
              <span>SOCIAL MEDIA</span>

              <strong>
                Cash Empowerment Association
              </strong>
            </div>

          </div>

        </div>

      </section>


      {/* CONTACT OPTIONS */}
      <section className="contact-options-section">

        <div className="contact-options-container">

          <div className="contact-options-heading">

            <div>
              <span className="section-eyebrow">
                HOW CAN WE HELP?
              </span>

              <h2>
                Reach out for
                what you need.
              </h2>
            </div>

            <span className="contact-options-count">
              03 OPTIONS
            </span>

          </div>


          <div className="contact-options-grid">

            <article className="contact-option-card">

              <div className="contact-option-top">
                <span>01</span>
                <span>ASSISTANCE</span>
              </div>

              <div className="contact-option-icon">
                ?
              </div>

              <h3>
                Need Assistance?
              </h3>

              <p>
                If you or someone you know needs support,
                contact the association to learn more about
                available assistance.
              </p>

              <a
                href="tel:0544180001"
                className="contact-option-button"
              >
                Call Us →
              </a>

            </article>


            <article className="contact-option-card">

              <div className="contact-option-top">
                <span>02</span>
                <span>SUPPORT</span>
              </div>

              <div className="contact-option-icon">
                ♥
              </div>

              <h3>
                Want to Support Us?
              </h3>

              <p>
                Learn how you can support Cash Empowerment
                Association and its community-focused work.
              </p>

              <Link
                to="/donate"
                className="contact-option-button"
              >
                Support Us →
              </Link>

            </article>


            <article className="contact-option-card">

              <div className="contact-option-top">
                <span>03</span>
                <span>PARTNERSHIP</span>
              </div>

              <div className="contact-option-icon">
                ↗
              </div>

              <h3>
                Want to Partner?
              </h3>

              <p>
                Organizations, groups, and individuals interested
                in working with the association can get in touch.
              </p>

              <a
                href="tel:0544180001"
                className="contact-option-button"
              >
                Contact Us →
              </a>

            </article>

          </div>

        </div>

      </section>


      {/* LOCATION / CONNECTION */}
      <section className="contact-connect-section">

        <div className="contact-connect-container">

          <div className="contact-connect-visual">

            <span>02</span>

            <strong>
              Connected
              <br />
              to community.
            </strong>

            <small>
              ASHONGMAN ESTATE
            </small>

          </div>


          <div className="contact-connect-content">

            <span className="section-eyebrow">
              FIND US
            </span>

            <h2>
              Cash Empowerment
              Association.
            </h2>

            <p>
              Our physical location is at Ashongman Estate.
              Contact us directly for enquiries, assistance,
              or further information.
            </p>

            <a
              href="tel:0544180001"
              className="contact-connect-button"
            >
              054 418 0001 →
            </a>

          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="contact-final-section">

        <div className="contact-final-container">

          <span>
            NKABOM NA 3YƐ
          </span>

          <h2>
            Together,
            <br />
            we can make a difference.
          </h2>

          <p>
            Connect with Cash Empowerment Association
            and become part of the journey.
          </p>

          <Link
            to="/get-involved"
            className="contact-final-button"
          >
            Get Involved →
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Contact;