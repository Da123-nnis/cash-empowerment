import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function ActivitiesManager() {
  const navigate = useNavigate();

  const [activities, setActivities] = useState([]);
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const loadActivities = async () => {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("activities")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      console.error("Activities fetch error:", fetchError);
      setError(fetchError.message);
      setLoading(false);
      return;
    }

    setActivities(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadActivities();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this activity?"
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(id);
    setError("");

    const { error: deleteError } = await supabase
      .from("activities")
      .delete()
      .eq("id", id);

    if (deleteError) {
      console.error("Activity delete error:", deleteError);
      setError(deleteError.message);
      setDeletingId(null);
      return;
    }

    setActivities((current) =>
      current.filter((activity) => activity.id !== id)
    );

    setDeletingId(null);
  };

  const formatDate = (date) => {
    if (!date) {
      return "";
    }

    return new Date(date).toLocaleDateString("en-GH", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const publishedCount = activities.filter(
    (activity) => activity.published
  ).length;

  const draftCount = activities.filter(
    (activity) => !activity.published
  ).length;

  const filteredActivities = activities.filter((activity) => {
    if (filter === "published") {
      return activity.published;
    }

    if (filter === "drafts") {
      return !activity.published;
    }

    return true;
  });

  return (
    <main className="admin-manager-page">
      <div className="admin-manager-container">

        {/* =====================================================
            TOP BAR
        ===================================================== */}

        <div className="admin-manager-top">

          <button
            type="button"
            className="admin-back-button"
            onClick={() => navigate("/admin")}
          >
            ← Dashboard
          </button>

          <button
            type="button"
            className="admin-primary-button"
            onClick={() =>
              navigate("/admin/activities/new")
            }
          >
            + Add Activity
          </button>

        </div>


        {/* =====================================================
            HEADER
        ===================================================== */}

        <header className="admin-manager-header">

          <div>
            <span className="admin-eyebrow">
              CONTENT MANAGEMENT
            </span>

            <h1>Activities.</h1>

            <p>
              Manage the community activities and outreach
              updates published by Cash Empowerment Association.
            </p>
          </div>

          <div className="admin-manager-total">
            <span>
              {activities.length}
            </span>

            <small>
              TOTAL ACTIVITIES
            </small>
          </div>

        </header>


        {/* =====================================================
            FILTERS
        ===================================================== */}

        <div className="admin-manager-controls">

          <div className="admin-filter-tabs">

            <button
              type="button"
              className={
                filter === "all"
                  ? "admin-filter-tab active"
                  : "admin-filter-tab"
              }
              onClick={() => setFilter("all")}
            >
              All
              <span>{activities.length}</span>
            </button>

            <button
              type="button"
              className={
                filter === "published"
                  ? "admin-filter-tab active"
                  : "admin-filter-tab"
              }
              onClick={() => setFilter("published")}
            >
              Published
              <span>{publishedCount}</span>
            </button>

            <button
              type="button"
              className={
                filter === "drafts"
                  ? "admin-filter-tab active"
                  : "admin-filter-tab"
              }
              onClick={() => setFilter("drafts")}
            >
              Drafts
              <span>{draftCount}</span>
            </button>

          </div>

          <button
            type="button"
            className="admin-refresh-button"
            onClick={loadActivities}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "↻ Refresh"}
          </button>

        </div>


        {/* =====================================================
            ERROR
        ===================================================== */}

        {error && (
          <div className="admin-form-message admin-form-error">
            {error}
          </div>
        )}


        {/* =====================================================
            CONTENT
        ===================================================== */}

        {loading ? (
          <div className="admin-manager-empty">
            <span>LOADING</span>

            <h2>
              Getting activities...
            </h2>
          </div>
        ) : filteredActivities.length === 0 ? (
          <div className="admin-manager-empty">

            <span>
              {filter === "drafts"
                ? "NO DRAFTS"
                : filter === "published"
                ? "NO PUBLISHED ACTIVITIES"
                : "NO ACTIVITIES YET"}
            </span>

            <h2>
              {filter === "all" ? (
                <>
                  Your first activity
                  <br />
                  starts here.
                </>
              ) : (
                <>
                  Nothing to show
                  <br />
                  in this filter.
                </>
              )}
            </h2>

            <p>
              {filter === "all"
                ? "Create an activity and it will appear in this management area."
                : "Try another filter or create a new activity."}
            </p>

            {filter === "all" && (
              <button
                type="button"
                className="admin-primary-button"
                onClick={() =>
                  navigate("/admin/activities/new")
                }
              >
                Create First Activity →
              </button>
            )}

          </div>
        ) : (
          <section className="admin-activity-list">

            {filteredActivities.map((activity, index) => (
              <article
                key={activity.id}
                className="admin-activity-item"
              >

                <div className="admin-activity-index">
                  {String(index + 1).padStart(2, "0")}
                </div>


                <div className="admin-activity-main">

                  <div className="admin-activity-meta">

                    <span>
                      {activity.category || "GENERAL"}
                    </span>

                    <span>
                      {formatDate(activity.created_at)}
                    </span>

                  </div>

                  <h2>
                    {activity.title}
                  </h2>

                  <p>
                    {activity.description ||
                      "No description provided."}
                  </p>

                </div>


                <div className="admin-activity-status">

                  <span
                    className={
                      activity.published
                        ? "activity-status published"
                        : "activity-status draft"
                    }
                  >
                    {activity.published
                      ? "PUBLISHED"
                      : "DRAFT"}
                  </span>

                </div>

<div className="admin-activity-actions">

  <button
    type="button"
    className="admin-item-edit"
    onClick={() =>
      navigate(
        `/admin/activities/${activity.id}/edit`
      )
    }
  >
    Edit
  </button>

  <button
    type="button"
    className="admin-item-delete"
    onClick={() =>
      handleDelete(activity.id)
    }
    disabled={
      deletingId === activity.id
    }
  >
    {deletingId === activity.id
      ? "Deleting..."
      : "Delete"}
  </button>



                </div>

              </article>
            ))}

          </section>
        )}

      </div>
    </main>
  );
}

export default ActivitiesManager;