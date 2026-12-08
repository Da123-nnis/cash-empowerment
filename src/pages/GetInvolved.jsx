import { Link } from "react-router-dom";

function GetInvolved() {
  const involvementOptions = [
    {
      number: "01",
      title: "Make a Donation",
      category: "SUPPORT",
      icon: "♥",
      description:
        "Support the association's community assistance, outreach, empowerment, and support initiatives.",
      link: "/donate",
      button: "Support Us →",
    },
    {
      number: "02",
      title: "Volunteer Your Time",
      category: "VOLUNTEER",
      icon: "◉",
      description:
        "Contribute your time, skills, and energy to activities that support people and communities.",
      link: "/contact",
      button: "Get in Touch →",
    },
    {
      number: "03",
      title: "Partner With Us",
      category: "PARTNERSHIP",
      icon: "↗",
      description:
        "Connect with the association if your organization or group would like to support our work.",
      link: "/contact",
      button: "Contact Us →",
    },
    {
      number: "04",
      title: "Spread Awareness",
      category: "COMMUNITY",
      icon: "◌",
      description:
        "Help more people discover our work by sharing our mission and community initiatives.",
      link: "/contact",
      button: "Connect With Us →",
    },
  ];

  return (
    <main className="inner-page">

      {/* HERO */}
      <section className="get-involved-hero">

        <div className="get-involved-hero-ring" />

        <div className="get-involved-hero-container">

          <div className="get-involved-hero-copy">

            <span className="inner-eyebrow">
              GET INVOLVED
            </span>

            <h1>
              Be Part of
              <br />
              <span>Something Bigger.</span>
            </h1>

            <p>
              There are many ways to support the work of Cash
              Empowerment Association and contribute to stronger
              communities.
            </p>

          </div>

          <div className="get-involved-hero-mark">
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
      <section className="involvement-intro-section">

        <div className="involvement-intro-container">

          <div className="involvement-intro-number">
            01
          </div>

          <div className="involvement-intro-heading">

            <span className="section-eyebrow">
              MAKE AN IMPACT
            </span>

            <h2>
              Your support can
              create real change.
            </h2>

          </div>

          <div className="involvement-intro-copy">

            <p>
              Supporting our work can take different forms.
              Whether through donations, volunteering,
              partnerships, or simply spreading awareness,
              every contribution can help us continue our
              community-focused initiatives.
            </p>

          </div>

        </div>

      </section>


      {/* OPTIONS */}
      <section className="involvement-options-section">

        <div className="involvement-options-container">

          <div className="involvement-options-heading">

            <div>
              <span className="section-eyebrow">
                WAYS TO GET INVOLVED
              </span>

              <h2>
                Choose how
                you want to help.
              </h2>
            </div>

            <span className="involvement-count">
              04 WAYS
            </span>

          </div>


          <div className="involvement-grid">

            {involvementOptions.map((option) => (
              <article
                className="involvement-card"
                key={option.number}
              >

                <div className="involvement-card-top">

                  <span className="involvement-number">
                    {option.number}
                  </span>

                  <span className="involvement-category">
                    {option.category}
                  </span>

                </div>


                <div className="involvement-icon">
                  {option.icon}
                </div>


                <h3>
                  {option.title}
                </h3>

                <p>
                  {option.description}
                </p>


                <Link
                  to={option.link}
                  className="involvement-card-button"
                >
                  {option.button}
                </Link>

              </article>
            ))}

          </div>

        </div>

      </section>


      {/* MEMBERSHIP */}
      <section className="membership-section">

        <div className="membership-container">

          <div className="membership-visual">

            <span>02</span>

            <strong>
              Stronger
              <br />
              together.
            </strong>

            <small>
              NKABOM NA 3YƐ
            </small>

          </div>


          <div className="membership-content">

            <span className="section-eyebrow">
              BECOME PART OF THE COMMUNITY
            </span>

            <h2>
              Interested in becoming
              a member?
            </h2>

            <p>
              If you would like to learn more about becoming
              involved with Cash Empowerment Association,
              contact the association directly.
            </p>

            <Link
              to="/contact"
              className="membership-button"
            >
              Contact the Association →
            </Link>

          </div>

        </div>

      </section>


      {/* SUPPORT MESSAGE */}
      <section className="involvement-message-section">

        <div className="involvement-message-container">

          <div>
            <span className="section-eyebrow">
              WHY IT MATTERS
            </span>

            <h2>
              Small contributions
              can support meaningful work.
            </h2>
          </div>

          <p>
            When people come together around a common purpose,
            communities can become stronger. Your support can
            help Cash Empowerment Association continue reaching
            people who need assistance.
          </p>

        </div>

      </section>


      {/* CTA */}
      <section className="involvement-final-section">

        <div className="involvement-final-container">

          <span>
            NKABOM NA 3YƐ
          </span>

          <h2>
            Together,
            <br />
            we can do more.
          </h2>

          <p>
            Join us in supporting people, strengthening
            communities, and building better futures.
          </p>

          <div className="involvement-final-buttons">

            <Link
              to="/donate"
              className="involvement-primary-button"
            >
              Support Our Work →
            </Link>

            <Link
              to="/contact"
              className="involvement-secondary-button"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default GetInvolved;