import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function GalleryManager() {
  const navigate = useNavigate();

  const [gallery, setGallery] = useState([]);
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const loadGallery = async () => {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("gallery")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      console.error("Gallery fetch error:", fetchError);
      setError(fetchError.message);
      setLoading(false);
      return;
    }

    setGallery(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this gallery photo?"
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(item.id);
    setError("");

    // =====================================================
    // 1. DELETE DATABASE RECORD
    // =====================================================

    const { error: deleteError } = await supabase
      .from("gallery")
      .delete()
      .eq("id", item.id);

    if (deleteError) {
      console.error(
        "Gallery database delete error:",
        deleteError
      );

      setError(deleteError.message);
      setDeletingId(null);
      return;
    }

    // =====================================================
    // 2. DELETE STORAGE FILE
    // =====================================================

    if (item.image_url) {
      try {
        const url = new URL(item.image_url);
        const marker = "/storage/v1/object/public/gallery/";

        const markerIndex = url.pathname.indexOf(marker);

        if (markerIndex !== -1) {
          const filePath = decodeURIComponent(
            url.pathname.substring(
              markerIndex + marker.length
            )
          );

          await supabase.storage
            .from("gallery")
            .remove([filePath]);
        }
      } catch (storageError) {
        console.error(
          "Gallery storage cleanup error:",
          storageError
        );
      }
    }

    setGallery((current) =>
      current.filter((galleryItem) =>
        galleryItem.id !== item.id
      )
    );

    setDeletingId(null);
  };

  const publishedCount = gallery.filter(
    (item) => item.published
  ).length;

  const draftCount = gallery.filter(
    (item) => !item.published
  ).length;

  const filteredGallery = gallery.filter((item) => {
    if (filter === "published") {
      return item.published;
    }

    if (filter === "drafts") {
      return !item.published;
    }

    return true;
  });

  return (
    <main className="admin-gallery-page">
      <div className="admin-gallery-container">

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
              navigate("/admin/gallery/new")
            }
          >
            + Add Photo
          </button>

        </div>


        {/* =====================================================
            HEADER
        ===================================================== */}

        <header className="admin-manager-header">

          <div>
            <span className="admin-eyebrow">
              MEDIA MANAGEMENT
            </span>

            <h1>Gallery.</h1>

            <p>
              Manage the photos and visual stories that
              represent the work of Cash Empowerment
              Association.
            </p>
          </div>

          <div className="admin-manager-total">

            <span>
              {gallery.length}
            </span>

            <small>
              TOTAL PHOTOS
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
              <span>{gallery.length}</span>
            </button>

            <button
              type="button"
              className={
                filter === "published"
                  ? "admin-filter-tab active"
                  : "admin-filter-tab"
              }
              onClick={() =>
                setFilter("published")
              }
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
            onClick={loadGallery}
            disabled={loading}
          >
            {loading
              ? "Refreshing..."
              : "↻ Refresh"}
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
              Getting gallery...
            </h2>

          </div>

        ) : filteredGallery.length === 0 ? (

          <div className="admin-manager-empty">

            <span>
              {filter === "drafts"
                ? "NO DRAFTS"
                : filter === "published"
                ? "NO PUBLISHED PHOTOS"
                : "NO PHOTOS YET"}
            </span>

            <h2>
              {filter === "all" ? (
                <>
                  Your first photo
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
                ? "Upload a photo and it will appear in this management area."
                : "Try another filter or upload a new photo."}
            </p>

            {filter === "all" && (
              <button
                type="button"
                className="admin-primary-button"
                onClick={() =>
                  navigate("/admin/gallery/new")
                }
              >
                Upload First Photo →
              </button>
            )}

          </div>

        ) : (

          <section className="admin-gallery-grid">

            {filteredGallery.map((item, index) => (
              <article
                key={item.id}
                className="admin-gallery-card"
              >

                <div className="admin-gallery-image">

                  <img
                    src={item.image_url}
                    alt={item.title}
                  />

                  <span className="admin-gallery-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>


                <div className="admin-gallery-card-content">

                  <div className="admin-activity-meta">

                    <span>
                      {item.category || "GENERAL"}
                    </span>

                    <span>
                      {item.published
                        ? "PUBLISHED"
                        : "DRAFT"}
                    </span>

                  </div>

                  <h2>
                    {item.title}
                  </h2>


                  <div className="admin-gallery-card-actions">

                    <span
                      className={
                        item.published
                          ? "activity-status published"
                          : "activity-status draft"
                      }
                    >
                      {item.published
                        ? "PUBLISHED"
                        : "DRAFT"}
                    </span>

                    <button
                      type="button"
                      className="admin-item-delete"
                      onClick={() =>
                        handleDelete(item)
                      }
                      disabled={
                        deletingId === item.id
                      }
                    >
                      {deletingId === item.id
                        ? "Deleting..."
                        : "Delete"}
                    </button>

                  </div>

                </div>

              </article>
            ))}

          </section>

        )}

      </div>
    </main>
  );
}

export default GalleryManager;