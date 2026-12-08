import { Link } from "react-router-dom";

function OurWork() {
  const workAreas = [
    {
      number: "01",
      title: "Community Assistance",
      description:
        "Supporting individuals and communities through practical assistance and community-focused initiatives.",
      icon: "🤝",
    },
    {
      number: "02",
      title: "Women Empowerment",
      description:
        "Supporting women with opportunities and assistance that can help them establish themselves and move forward.",
      icon: "👩🏽",
    },
    {
      number: "03",
      title: "Vulnerable Children",
      description:
        "Supporting vulnerable children and contributing to efforts that provide care, assistance, and a better future.",
      icon: "🧒🏽",
    },
    {
      number: "04",
      title: "Hunger & Feeding Support",
      description:
        "Providing community-focused support for people experiencing hunger and difficult circumstances.",
      icon: "🍲",
    },
    {
      number: "05",
      title: "Hospital Bill Assistance",
      description:
        "Helping people facing financial difficulties with hospital bills and related challenges.",
      icon: "🏥",
    },
    {
      number: "06",
      title: "Support for Homeless People",
      description:
        "Extending compassion and practical support to people experiencing homelessness.",
      icon: "🏠",
    },
    {
      number: "07",
      title: "Prison Support",
      description:
        "Supporting people connected to correctional facilities through donations and community assistance.",
      icon: "👐🏽",
    },
    {
      number: "08",
      title: "Financial Empowerment",
      description:
        "Helping individuals establish themselves and work toward greater financial stability.",
      icon: "📈",
    },
  ];

  return (
    <main className="inner-page">

      {/* HERO */}
      <section className="inner-hero work-hero">
        <div className="inner-hero-container">

          <span className="inner-eyebrow">
            OUR WORK
          </span>

          <h1>
            Turning Support
            <br />
            Into Impact.
          </h1>

          <p>
            Our work focuses on practical assistance, empowerment,
            outreach, and support for individuals and communities
            facing difficult circumstances.
          </p>

        </div>
      </section>


      {/* INTRO */}
      <section className="work-intro-section">
        <div className="work-intro-container">

          <div>
            <span className="section-eyebrow">
              WHAT WE DO
            </span>

            <h2>
              Supporting people
              where they need it most.
            </h2>
          </div>

          <div className="work-intro-copy">
            <p>
              Cash Empowerment Association works across different
              areas of community support and empowerment.
            </p>

            <p>
              From supporting vulnerable children and people facing
              hunger to women empowerment, hospital bill assistance,
              prison support, and helping people establish themselves,
              our work is focused on creating meaningful support.
            </p>
          </div>

        </div>
      </section>


      {/* WORK GRID */}
      <section className="work-page-section">
        <div className="work-page-container">

          <div className="work-page-header">
            <span className="section-eyebrow">
              AREAS OF IMPACT
            </span>

            <h2>
              Where our work
              makes a difference.
            </h2>
          </div>


          <div className="work-page-grid">

            {workAreas.map((work) => (
              <article
                className="work-page-card"
                key={work.number}
              >
                <div className="work-page-card-top">
                  <span className="work-page-number">
                    {work.number}
                  </span>

                  <span className="work-page-icon">
                    {work.icon}
                  </span>
                </div>

                <h3>{work.title}</h3>

                <p>{work.description}</p>

                <div className="work-page-arrow">
                  →
                </div>
              </article>
            ))}

          </div>

        </div>
      </section>


      {/* COMMUNITY IMPACT */}
      <section className="work-impact-section">
        <div className="work-impact-container">

          <div className="work-impact-content">

            <span className="section-eyebrow">
              COMMUNITY IMPACT
            </span>

            <h2>
              Every act of support
              can matter.
            </h2>

            <p>
              Our initiatives are driven by the belief that
              communities become stronger when people come
              together to support one another.
            </p>

            <p>
              Through outreach, donations, empowerment,
              and practical assistance, we seek to reach
              people who need support and contribute to
              better futures.
            </p>

            <Link
              to="/activities"
              className="work-impact-button"
            >
              See Our Activities →
            </Link>

          </div>

          <div className="work-impact-statement">
            <span>NKABOM NA 3YƐ</span>

            <strong>
              Together,
              <br />
              we can make
              <br />
              a difference.
            </strong>
          </div>

        </div>
      </section>


      {/* CTA */}
      <section className="about-cta-section">

        <div className="about-cta-container">

          <div>
            <span>
              GET INVOLVED
            </span>

            <h2>
              Be part of the work
              that supports communities.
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

export default OurWork;