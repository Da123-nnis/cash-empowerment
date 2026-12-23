
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function VideosManager() {
  const navigate = useNavigate();

  const [videos, setVideos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const loadVideos = async () => {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("videos")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      console.error("Videos fetch error:", fetchError);
      setError(fetchError.message);
      setLoading(false);
      return;
    }

    setVideos(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadVideos();
  }, []);

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this video?"
    );

    if (!confirmed) return;

    setDeletingId(item.id);
    setError("");

    // 1. Delete database record
    const { error: deleteError } = await supabase
      .from("videos")
      .delete()
      .eq("id", item.id);

    if (deleteError) {
      console.error("Video database delete error:", deleteError);
      setError(deleteError.message);
      setDeletingId(null);
      return;
    }

    // 2. Delete Storage file
    if (item.file_path) {
      const { error: storageError } = await supabase.storage
        .from("videos")
        .remove([item.file_path]);

      if (storageError) {
        console.error("Video storage cleanup error:", storageError);
        setError(
          "Video record deleted, but its storage file could not be removed: " +
          storageError.message
        );
      }
    }

    setVideos((current) =>
      current.filter((video) => video.id !== item.id)
    );

    setDeletingId(null);
  };

  const publishedCount = videos.filter(
    (item) => item.published
  ).length;

  const draftCount = videos.filter(
    (item) => !item.published
  ).length;

  const filteredVideos = videos.filter((item) => {
    if (filter === "published") return item.published;
    if (filter === "drafts") return !item.published;
    return true;
  });

  return (
    <main className="admin-gallery-page">
      <div className="admin-gallery-container">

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
            onClick={() => navigate("/admin/videos/new")}
          >
            + Add Video
          </button>
        </div>

        {/* HEADER */}

        <header className="admin-manager-header">
          <div>
            <span className="admin-eyebrow">
              MEDIA MANAGEMENT
            </span>

            <h1>Videos.</h1>

            <p>
              Manage the video stories, community activities,
              and impact highlights of Cash Empowerment
              Association.
            </p>
          </div>

          <div className="admin-manager-total">
            <span>{videos.length}</span>
            <small>TOTAL VIDEOS</small>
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
              All <span>{videos.length}</span>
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
              Published <span>{publishedCount}</span>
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
              Drafts <span>{draftCount}</span>
            </button>

          </div>

          <button
            type="button"
            className="admin-refresh-button"
            onClick={loadVideos}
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
            <h2>Getting videos...</h2>
          </div>
        ) : filteredVideos.length === 0 ? (
          <div className="admin-manager-empty">
            <span>
              {filter === "drafts"
                ? "NO DRAFTS"
                : filter === "published"
                ? "NO PUBLISHED VIDEOS"
                : "NO VIDEOS YET"}
            </span>

            <h2>
              {filter === "all" ? (
                <>
                  Your first video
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
                ? "Upload a video and it will appear in this management area."
                : "Try another filter or upload a new video."}
            </p>

            {filter === "all" && (
              <button
                type="button"
                className="admin-primary-button"
                onClick={() => navigate("/admin/videos/new")}
              >
                Upload First Video →
              </button>
            )}
          </div>
        ) : (
          <section className="admin-gallery-grid">
            {filteredVideos.map((item, index) => {
              const { data } = supabase.storage
                .from("videos")
                .getPublicUrl(item.file_path);

              return (
                <article
                  key={item.id}
                  className="admin-gallery-card"
                >
                  <div className="admin-gallery-image">
                    <video
                      src={data.publicUrl}
                      controls
                      preload="metadata"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />

                    <span className="admin-gallery-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="admin-gallery-card-content">

                    <div className="admin-activity-meta">
                      <span>VIDEO</span>
                      <span>
                        {item.published ? "PUBLISHED" : "DRAFT"}
                      </span>
                    </div>

                    <h2>{item.title}</h2>

                    {item.description && (
                      <p>{item.description}</p>
                    )}

                    <div className="admin-gallery-card-actions">
                      <span
                        className={
                          item.published
                            ? "activity-status published"
                            : "activity-status draft"
                        }
                      >
                        {item.published ? "PUBLISHED" : "DRAFT"}
                      </span>

                      <button
                        type="button"
                        className="admin-item-delete"
                        onClick={() => handleDelete(item)}
                        disabled={deletingId === item.id}
                      >
                        {deletingId === item.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </div>

                  </div>
                </article>
              );
            })}
          </section>
        )}

      </div>
    </main>
  );
}

export default VideosManager;
