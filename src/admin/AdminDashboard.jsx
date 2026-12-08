import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    activities: 0,
    events: 0,
    gallery: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      setLoading(true);
      setError("");

      const [
        activitiesResult,
        eventsResult,
        galleryResult,
      ] = await Promise.all([
        supabase
          .from("activities")
          .select("*", { count: "exact", head: true })
          .eq("published", true),

        supabase
          .from("events")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("gallery")
          .select("*", { count: "exact", head: true }),
      ]);

      if (
        activitiesResult.error ||
        eventsResult.error ||
        galleryResult.error
      ) {
        console.error(
          "Dashboard stats error:",
          activitiesResult.error ||
            eventsResult.error ||
            galleryResult.error
        );

        setError("Unable to load dashboard statistics.");
      }

      setStats({
        activities: activitiesResult.count || 0,
        events: eventsResult.count || 0,
        gallery: galleryResult.count || 0,
      });

      setLoading(false);
    };

    loadStats();
  }, []);

  return (
    <main className="admin-dashboard-page">
      <div className="admin-dashboard-container">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <header className="admin-dashboard-header">
          <div>
            <span className="admin-eyebrow">
              ADMINISTRATION
            </span>

            <h1>Dashboard.</h1>

            <p>
              Manage the content and public updates of
              Cash Empowerment Association.
            </p>
          </div>

          <div className="admin-dashboard-status">
            <span className="admin-status-dot"></span>
            <span>SYSTEM ONLINE</span>
          </div>
        </header>


        {/* =====================================================
            ERROR
        ===================================================== */}

        {error && (
          <div className="admin-form-message admin-form-error">
            {error}
          </div>
        )}


        {/* =====================================================
            OVERVIEW
        ===================================================== */}

        <section className="admin-overview-section">

          <div className="admin-section-heading">
            <div>
              <span>01</span>
              <h2>Overview</h2>
            </div>

            <p>
              Your website content at a glance.
            </p>
          </div>


          <div className="admin-stats-grid">

            <article className="admin-stat-card">
              <div className="admin-stat-top">
                <span>ACTIVITIES</span>
                <span>01</span>
              </div>

              <strong>
                {loading ? "—" : stats.activities}
              </strong>

              <p>
                Published community updates
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate("/admin/activities")
                }
              >
                Manage Activities →
              </button>
            </article>


            <article className="admin-stat-card">
              <div className="admin-stat-top">
                <span>EVENTS</span>
                <span>02</span>
              </div>

              <strong>
                {loading ? "—" : stats.events}
              </strong>

              <p>
                Upcoming programs and events
              </p>

              <button
                type="button"
                onClick={() =>
                  alert("Events management is coming next.")
                }
              >
                Manage Events →
              </button>
            </article>


            <article className="admin-stat-card">
              <div className="admin-stat-top">
                <span>GALLERY</span>
                <span>03</span>
              </div>

              <strong>
                {loading ? "—" : stats.gallery}
              </strong>

              <p>
                Photos and visual stories
              </p>

              <button
                type="button"
                onClick={() =>
                  alert("Gallery management is coming next.")
                }
              >
                Manage Gallery →
              </button>
            </article>

          </div>

        </section>


        {/* =====================================================
            QUICK ACTIONS
        ===================================================== */}

        <section className="admin-actions-section">

          <div className="admin-section-heading">
            <div>
              <span>02</span>
              <h2>Quick Actions</h2>
            </div>

            <p>
              Common administration tasks.
            </p>
          </div>


          <div className="admin-actions-grid">

            <button
              type="button"
              className="admin-action-card"
              onClick={() =>
                navigate("/admin/activities")
              }
            >
              <span className="admin-action-number">
                01
              </span>

              <strong>
                Manage Activities
              </strong>

              <small>
                View and publish community updates →
              </small>
            </button>


            <button
              type="button"
              className="admin-action-card"
              onClick={() =>
                alert("Events management is coming next.")
              }
            >
              <span className="admin-action-number">
                02
              </span>

              <strong>
                Manage Events
              </strong>

              <small>
                Create and manage upcoming programs →
              </small>
            </button>


            <button
              type="button"
              className="admin-action-card"
              onClick={() =>
                alert("Gallery management is coming next.")
              }
            >
              <span className="admin-action-number">
                03
              </span>

              <strong>
                Manage Gallery
              </strong>

              <small>
                Add photos and visual stories →
              </small>
            </button>

          </div>

        </section>


        {/* =====================================================
            WEBSITE PREVIEW
        ===================================================== */}

        <section className="admin-dashboard-footer">

          <div>
            <span>PUBLIC WEBSITE</span>

            <h3>
              See what visitors see.
            </h3>

            <p>
              Open the live public-facing website
              without leaving the administration panel.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              window.open("/", "_blank")
            }
          >
            View Website ↗
          </button>

        </section>

      </div>
    </main>
  );
}

export default AdminDashboard;