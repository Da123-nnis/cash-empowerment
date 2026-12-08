import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function AddActivity() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [published, setPublished] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const { error: insertError } = await supabase
      .from("activities")
      .insert({
        title: title.trim(),
        category: category.trim() || null,
        description: description.trim() || null,
        published,
      });

    if (insertError) {
      console.error("Activity creation error:", insertError);
      setError(insertError.message);
      setSaving(false);
      return;
    }

    setSuccess("Activity created successfully.");

    setTitle("");
    setCategory("");
    setDescription("");
    setPublished(true);

    setSaving(false);
  };

  return (
    <main className="admin-form-page">
      <div className="admin-form-container">
        <button
          type="button"
          className="admin-back-button"
          onClick={() => navigate("/admin")}
        >
          ← Back to Dashboard
        </button>

        <div className="admin-form-header">
          <span className="admin-eyebrow">ACTIVITIES</span>

          <h1>Add a new activity.</h1>

          <p>
            Publish a community activity or outreach update
            to the Cash Empowerment Association website.
          </p>
        </div>

        <form
          className="admin-content-form"
          onSubmit={handleSubmit}
        >
          <div className="admin-form-group">
            <label htmlFor="activity-title">
              Activity Title
            </label>

            <input
              id="activity-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Community Outreach"
              required
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="activity-category">
              Category
            </label>

            <input
              id="activity-category"
              type="text"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              placeholder="e.g. COMMUNITY"
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="activity-description">
              Description
            </label>

            <textarea
              id="activity-description"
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
              <strong>Publish immediately</strong>
              <small>
                Published activities can appear on the public
                website.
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
              onClick={() => navigate("/admin")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="admin-primary-button"
              disabled={saving}
            >
              {saving ? "Creating..." : "Create Activity →"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default AddActivity;