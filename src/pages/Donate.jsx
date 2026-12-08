import { Link } from "react-router-dom";

function Donate() {
  return (
    <main className="inner-page">

      {/* HERO */}
      <section className="donate-hero">

        <div className="donate-hero-ring" />

        <div className="donate-hero-container">

          <div className="donate-hero-copy">

            <span className="inner-eyebrow">
              SUPPORT OUR MISSION
            </span>

            <h1>
              Give Support.
              <br />
              <span>Create Impact.</span>
            </h1>

            <p>
              Your support can help Cash Empowerment Association
              continue its community assistance, outreach,
              empowerment, and support initiatives.
            </p>

          </div>

          <div className="donate-hero-mark">
            <span>NKABOM</span>

            <strong>
              NA
              <br />
              3YƐ
            </strong>
          </div>

        </div>

      </section>


      {/* INTRO */}
      <section className="donate-intro-section">

        <div className="donate-intro-container">

          <div className="donate-intro-number">
            01
          </div>

          <div className="donate-intro-heading">

            <span className="section-eyebrow">
              YOUR SUPPORT MATTERS
            </span>

            <h2>
              Together, we can
              support those in need.
            </h2>

          </div>

          <div className="donate-intro-copy">

            <p>
              Contributions help support the association's
              community-focused work and initiatives.
            </p>

            <p>
              If you would like to make a contribution,
              please use the details below and contact the
              association to confirm the current information
              before making a transfer.
            </p>

          </div>

        </div>

      </section>


      {/* DONATION METHODS */}
      <section className="donate-methods-section">

        <div className="donate-methods-container">

          <div className="donate-methods-heading">

            <div>
              <span className="section-eyebrow">
                WAYS TO SUPPORT
              </span>

              <h2>
                Choose how
                you want to give.
              </h2>
            </div>

            <span className="donate-methods-count">
              02 METHODS
            </span>

          </div>

<div className="donate-methods-grid">

  {/* =================================================
      MOMO
  ================================================= */}

  <article className="donate-method-card">

    <div className="donate-method-top">
      <span>01</span>

      <span>
        MOBILE MONEY
      </span>
    </div>

    <div className="donate-method-icon">
      <span>₵</span>
    </div>

    <h3>
      MoMo Support
    </h3>

    <p>
      You can support Cash Empowerment Association
      through Mobile Money.
    </p>

    <div className="donate-method-number">
      054 293 3463
    </div>

    <div className="donation-account-name">
      VICTORIA ACQUAH
    </div>

    <small>
      Mobile Money Account Name
    </small>

  </article>


  {/* =================================================
      GCB
  ================================================= */}

  <article className="donate-method-card">

    <div className="donate-method-top">
      <span>02</span>

      <span>
        BANK SUPPORT
      </span>
    </div>

    <div className="donate-method-icon">
      <span>+</span>
    </div>

    <h3>
      GCB Bank
    </h3>

    <p>
      Support the work of Cash Empowerment Association
      through our GCB account.
    </p>

    <div className="donate-method-number">
      1321010108312
    </div>

    <div className="donation-account-name">
      VICTORIA ACQUAH
    </div>

    <small>
      GCB Account Name
    </small>

  </article>

</div>

          

        </div>

      </section>


      {/* BEFORE DONATING */}
      <section className="donate-notice-section">

        <div className="donate-notice-container">

          <div className="donate-notice-icon">
            !
          </div>

          <div>

            <span className="section-eyebrow">
              IMPORTANT
            </span>

            <h2>
              Please confirm donation details first.
            </h2>

            <p>
              Donation information can change. Please contact
              Cash Empowerment Association at
              <a href="tel:0544180001">
                {" "}054 418 0001
              </a>
              {" "}to confirm the current donation details
              before making a transfer.
            </p>

          </div>

        </div>

      </section>


      {/* WHAT SUPPORT HELPS */}
      <section className="donate-impact-section">

        <div className="donate-impact-container">

          <div className="donate-impact-visual">

            <span>
              03
            </span>

            <strong>
              Your support
              <br />
              can help.
            </strong>

            <small>
              NKABOM NA 3YƐ
            </small>

          </div>


          <div className="donate-impact-content">

            <span className="section-eyebrow">
              AREAS OF SUPPORT
            </span>

            <h2>
              Supporting work
              that reaches people.
            </h2>

            <p>
              The association's work includes community
              assistance, women empowerment, support for
              vulnerable children, hunger and feeding support,
              hospital bill assistance, prison support,
              and helping people establish themselves.
            </p>

            <Link
              to="/our-work"
              className="donate-impact-button"
            >
              Explore Our Work →
            </Link>

          </div>

        </div>

      </section>


      {/* CONTACT */}
      <section className="donate-contact-section">

        <div className="donate-contact-container">

          <span className="section-eyebrow">
            HAVE QUESTIONS?
          </span>

          <h2>
            Want to know more
            before supporting us?
          </h2>

          <p>
            Contact Cash Empowerment Association directly
            for more information about supporting our work.
          </p>

          <a
            href="tel:0544180001"
            className="donate-contact-button"
          >
            054 418 0001 →
          </a>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="donate-final-section">

        <div className="donate-final-container">

          <span>
            NKABOM NA 3YƐ
          </span>

          <h2>
            Together,
            <br />
            we can do more.
          </h2>

          <p>
            Every contribution can help support meaningful
            work within our communities.
          </p>

          <Link
            to="/contact"
            className="donate-final-button"
          >
            Contact the Association →
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Donate;