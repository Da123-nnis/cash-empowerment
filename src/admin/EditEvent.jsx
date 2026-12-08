import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";

function EditEvent() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [published, setPublished] = useState(true);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadEvent = async () => {
      setLoading(true);
      setError("");

      const { data, error: fetchError } = await supabase
        .from("events")
        .select("*")
        .eq("id", id)
        .single();

      if (fetchError) {
        console.error("Event fetch error:", fetchError);
        setError(fetchError.message);
        setLoading(false);
        return;
      }

      setTitle(data.title || "");
      setEventDate(data.event_date || "");
      setLocation(data.location || "");
      setDescription(data.description || "");
      setImageUrl(data.image_url || "");
      setPublished(Boolean(data.published));

      setLoading(false);
    };

    loadEvent();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const { error: updateError } = await supabase
      .from("events")
      .update({
        title: title.trim(),
        event_date: eventDate || null,
        location: location.trim() || null,
        description: description.trim() || null,
        image_url: imageUrl.trim() || null,
        published,
      })
      .eq("id", id);

    if (updateError) {
      console.error("Event update error:", updateError);
      setError(updateError.message);
      setSaving(false);
      return;
    }

    setSuccess("Event updated successfully.");
    setSaving(false);

    setTimeout(() => {
      navigate("/admin/events");
    }, 800);
  };

  if (loading) {
    return (
      <main className="admin-form-page">
        <div className="admin-form-container">
          <div className="admin-manager-empty">
            <span>LOADING</span>

            <h2>
              Getting event...
            </h2>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-form-page">
      <div className="admin-form-container">

        <button
          type="button"
          className="admin-back-button"
          onClick={() =>
            navigate("/admin/events")
          }
        >
          ← Back to Events
        </button>

        <div className="admin-form-header">
          <span className="admin-eyebrow">
            EDIT EVENT
          </span>

          <h1>
            Update event.
          </h1>

          <p>
            Make changes to this event and control
            whether it is published on the public website.
          </p>
        </div>

        <form
          className="admin-content-form"
          onSubmit={handleSubmit}
        >

          <div className="admin-form-group">
            <label htmlFor="edit-event-title">
              Event Title
            </label>

            <input
              id="edit-event-title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="e.g. Community Outreach Day"
              required
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="edit-event-date">
              Event Date
            </label>

            <input
              id="edit-event-date"
              type="date"
              value={eventDate}
              onChange={(event) =>
                setEventDate(event.target.value)
              }
              required
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="edit-event-location">
              Location
            </label>

            <input
              id="edit-event-location"
              type="text"
              value={location}
              onChange={(event) =>
                setLocation(event.target.value)
              }
              placeholder="e.g. Ashongman Estate"
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="edit-event-description">
              Description
            </label>

            <textarea
              id="edit-event-description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Describe the event..."
              rows="7"
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="edit-event-image-url">
              Image URL
            </label>

            <input
              id="edit-event-image-url"
              type="url"
              value={imageUrl}
              onChange={(event) =>
                setImageUrl(event.target.value)
              }
              placeholder="https://..."
            />

            <small className="admin-form-help">
              Optional. Event image upload can be added later.
            </small>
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
                Publish event
              </strong>

              <small>
                Published events can appear on the
                public website.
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
                navigate("/admin/events")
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

export default EditEvent;