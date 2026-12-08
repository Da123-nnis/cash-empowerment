import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function EventsManager() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const loadEvents = async () => {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("events")
      .select("*")
      .order("event_date", { ascending: true });

    if (fetchError) {
      console.error("Events fetch error:", fetchError);
      setError(fetchError.message);
      setLoading(false);
      return;
    }

    setEvents(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(id);
    setError("");

    const { error: deleteError } = await supabase
      .from("events")
      .delete()
      .eq("id", id);

    if (deleteError) {
      console.error("Event delete error:", deleteError);
      setError(deleteError.message);
      setDeletingId(null);
      return;
    }

    setEvents((current) =>
      current.filter((event) => event.id !== id)
    );

    setDeletingId(null);
  };

  const formatDate = (date) => {
    if (!date) {
      return "No date";
    }

    return new Date(date).toLocaleDateString("en-GH", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const publishedCount = events.filter(
    (event) => event.published
  ).length;

  const draftCount = events.filter(
    (event) => !event.published
  ).length;

  const filteredEvents = events.filter((event) => {
    if (filter === "published") {
      return event.published;
    }

    if (filter === "drafts") {
      return !event.published;
    }

    return true;
  });

  return (
    <main className="admin-manager-page">
      <div className="admin-manager-container">

        {/* TOP BAR */}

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
              navigate("/admin/events/new")
            }
          >
            + Add Event
          </button>

        </div>


        {/* HEADER */}

        <header className="admin-manager-header">

          <div>
            <span className="admin-eyebrow">
              CONTENT MANAGEMENT
            </span>

            <h1>Events.</h1>

            <p>
              Manage upcoming programs, community events,
              and important activities for Cash Empowerment
              Association.
            </p>
          </div>

          <div className="admin-manager-total">

            <span>
              {events.length}
            </span>

            <small>
              TOTAL EVENTS
            </small>

          </div>

        </header>


        {/* FILTERS */}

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
              <span>{events.length}</span>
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
            onClick={loadEvents}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "↻ Refresh"}
          </button>

        </div>


        {/* ERROR */}

        {error && (
          <div className="admin-form-message admin-form-error">
            {error}
          </div>
        )}


        {/* CONTENT */}

        {loading ? (
          <div className="admin-manager-empty">

            <span>LOADING</span>

            <h2>
              Getting events...
            </h2>

          </div>
        ) : filteredEvents.length === 0 ? (

          <div className="admin-manager-empty">

            <span>
              {filter === "drafts"
                ? "NO DRAFTS"
                : filter === "published"
                ? "NO PUBLISHED EVENTS"
                : "NO EVENTS YET"}
            </span>

            <h2>
              {filter === "all" ? (
                <>
                  Your first event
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
                ? "Create an event and it will appear in this management area."
                : "Try another filter or create a new event."}
            </p>

            {filter === "all" && (
              <button
                type="button"
                className="admin-primary-button"
                onClick={() =>
                  navigate("/admin/events/new")
                }
              >
                Create First Event →
              </button>
            )}

          </div>

        ) : (

          <section className="admin-activity-list">

            {filteredEvents.map((event, index) => (
              <article
                key={event.id}
                className="admin-activity-item"
              >

                <div className="admin-activity-index">
                  {String(index + 1).padStart(2, "0")}
                </div>


                <div className="admin-activity-main">

                  <div className="admin-activity-meta">

                    <span>
                      {formatDate(event.event_date)}
                    </span>

                    <span>
                      {event.location || "LOCATION TBA"}
                    </span>

                  </div>

                  <h2>
                    {event.title}
                  </h2>

                  <p>
                    {event.description ||
                      "No description provided."}
                  </p>

                </div>


                <div className="admin-activity-status">

                  <span
                    className={
                      event.published
                        ? "activity-status published"
                        : "activity-status draft"
                    }
                  >
                    {event.published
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
                        `/admin/events/${event.id}/edit`
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="admin-item-delete"
                    onClick={() =>
                      handleDelete(event.id)
                    }
                    disabled={
                      deletingId === event.id
                    }
                  >
                    {deletingId === event.id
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

export default EventsManager;