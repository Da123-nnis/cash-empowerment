import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("activities")
      .select("id, title, category, description, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (fetchError) {
      console.error("Public activities fetch error:", fetchError);
      setError("We couldn't load our activities right now.");
      setLoading(false);
      return;
    }

    setActivities(data || []);
    setLoading(false);
  };

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-GH", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main className="activities-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="activities-hero">

        <div className="activities-hero-container">

          <div className="activities-hero-content">

            <p className="section-eyebrow">
              OUR ACTIVITIES
            </p>

            <h1>
              Action That
              <br />
              <span>Creates Impact.</span>
            </h1>

            <p>
              From community outreach to supporting vulnerable
              people, our activities are focused on practical
              assistance and meaningful community impact.
            </p>

          </div>

          <div className="activities-hero-badge">
            <span>NKABOM</span>
            <strong>NA</strong>
            <span>3YƐ</span>
          </div>

        </div>

      </section>


      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="activities-intro-section">

        <div className="activities-page-container">

          <div className="activities-page-section-heading">

            <div>
              <span className="activities-page-number">
                01
              </span>

              <span className="section-eyebrow">
                WHAT WE DO
              </span>

              <h2>
                Turning Our Mission
                <br />
                Into Action.
              </h2>
            </div>

            <p>
              Cash Empowerment Association carries out
              activities that respond to different needs
              within communities. These include outreach,
              donations, empowerment, feeding support,
              hospital bill assistance, and prison-related
              support.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          LIVE ACTIVITIES
      ===================================================== */}

      <section className="activities-live-section">

        <div className="activities-page-container">

          <div className="activities-page-section-heading">

            <div>
              <span className="activities-page-number">
                02
              </span>

              <span className="section-eyebrow">
                OUR ACTIVITIES
              </span>

              <h2>
                Supporting People
                <br />
                Through Action.
              </h2>
            </div>

            <p>
              Follow the latest activities and community
              initiatives published by Cash Empowerment
              Association.
            </p>

          </div>


          {loading ? (

            <div className="public-activities-state">
              <span>LOADING</span>
              <h3>Getting our latest activities...</h3>
            </div>

          ) : error ? (

            <div className="public-activities-state error">
              <span>ERROR</span>
              <h3>{error}</h3>

              <button
                type="button"
                onClick={loadActivities}
              >
                Try Again →
              </button>
            </div>

          ) : activities.length === 0 ? (

            <div className="public-activities-state">
              <span>COMING SOON</span>

              <h3>
                Our next activities
                <br />
                will appear here.
              </h3>

              <p>
                Follow Cash Empowerment Association for
                updates about our community work.
              </p>
            </div>

          ) : (

            <div className="public-activities-grid">

              {activities.map((activity, index) => (

                <article
                  key={activity.id}
                  className="public-activity-card"
                >

                  <div className="public-activity-visual">

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>
                      {(
                        activity.category ||
                        "COMMUNITY"
                      ).toUpperCase()}
                    </strong>

                  </div>

                  <div className="public-activity-content">

                    <div className="public-activity-meta">

                      <span>
                        {activity.category ||
                          "COMMUNITY"}
                      </span>

                      <time>
                        {formatDate(
                          activity.created_at
                        )}
                      </time>

                    </div>

                    <h3>
                      {activity.title}
                    </h3>

                    <p>
                      {activity.description ||
                        "Cash Empowerment Association continues to support communities through practical assistance and outreach."}
                    </p>

                  </div>

                </article>

              ))}

            </div>

          )}

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="activities-page-cta">

        <div className="activities-page-container">

          <div className="activities-page-cta-inner">

            <div>

              <span>
                NKABOM NA 3YƐ
              </span>

              <h2>
                Real People.
                <br />
                Real Needs.
                <br />
                Real Community Action.
              </h2>

              <p>
                Follow our activities and discover how
                you can support the work of Cash Empowerment
                Association.
              </p>

            </div>

            <Link
              to="/get-involved"
              className="activities-page-cta-button"
            >
              Get Involved →
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Activities;