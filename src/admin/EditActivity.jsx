import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";

function EditActivity() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [published, setPublished] = useState(true);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadActivity = async () => {
      setLoading(true);
      setError("");

      const { data, error: fetchError } = await supabase
        .from("activities")
        .select("*")
        .eq("id", id)
        .single();

      if (fetchError) {
        console.error("Activity fetch error:", fetchError);
        setError(fetchError.message);
        setLoading(false);
        return;
      }

      setTitle(data.title || "");
      setCategory(data.category || "");
      setDescription(data.description || "");
      setPublished(Boolean(data.published));

      setLoading(false);
    };

    loadActivity();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const { error: updateError } = await supabase
      .from("activities")
      .update({
        title: title.trim(),
        category: category.trim() || null,
        description: description.trim() || null,
        published,
      })
      .eq("id", id);

    if (updateError) {
      console.error("Activity update error:", updateError);
      setError(updateError.message);
      setSaving(false);
      return;
    }

    setSuccess("Activity updated successfully.");
    setSaving(false);

    setTimeout(() => {
      navigate("/admin/activities");
    }, 800);
  };

  if (loading) {
    return (
      <main className="admin-form-page">
        <div className="admin-form-container">
          <div className="admin-manager-empty">
            <span>LOADING</span>

            <h2>
              Getting activity...
            </h2>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-form-page">
      <div className="admin-form-container">

        {/* =====================================================
            BACK
        ===================================================== */}

        <button
          type="button"
          className="admin-back-button"
          onClick={() =>
            navigate("/admin/activities")
          }
        >
          ← Back to Activities
        </button>


        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="admin-form-header">

          <span className="admin-eyebrow">
            EDIT ACTIVITY
          </span>

          <h1>
            Update activity.
          </h1>

          <p>
            Make changes to this community activity
            and control whether it is published on
            the public website.
          </p>

        </div>


        {/* =====================================================
            FORM
        ===================================================== */}

        <form
          className="admin-content-form"
          onSubmit={handleSubmit}
        >

          <div className="admin-form-group">

            <label htmlFor="edit-activity-title">
              Activity Title
            </label>

            <input
              id="edit-activity-title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="e.g. Community Outreach"
              required
            />

          </div>


          <div className="admin-form-group">

            <label htmlFor="edit-activity-category">
              Category
            </label>

            <input
              id="edit-activity-category"
              type="text"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value)
              }
              placeholder="e.g. COMMUNITY"
            />

          </div>


          <div className="admin-form-group">

            <label htmlFor="edit-activity-description">
              Description
            </label>

            <textarea
              id="edit-activity-description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Describe what the association did..."
              rows="7"
            />

          </div>


          <label className="admin-publish-toggle">

            <input
              type="checkbox"
              checked={published}
              onChange={(event) =>
                setPublished(event.target.checked)
              }
            />

            <span>
              <strong>
                Publish activity
              </strong>

              <small>
                Published activities can appear on
                the public website.
              </small>
            </span>

          </label>


          {error && (
            <div className="admin-form-message admin-form-error">
              {error}
            </div>
          )}


          {success && (
            <div className="admin-form-message admin-form-success">
              {success}
            </div>
          )}


          <div className="admin-form-actions">

            <button
              type="button"
              className="admin-secondary-button"
              onClick={() =>
                navigate("/admin/activities")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="admin-primary-button"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : "Save Changes →"}
            </button>

          </div>

        </form>

      </div>
    </main>
  );
}

export default EditActivity;