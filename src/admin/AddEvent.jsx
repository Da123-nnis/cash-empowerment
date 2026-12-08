import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function AddEvent() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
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
      .from("events")
      .insert({
        title: title.trim(),
        description: description.trim() || null,
        event_date: eventDate || null,
        location: location.trim() || null,
        image_url: imageUrl.trim() || null,
        published,
      });

    if (insertError) {
      console.error("Event creation error:", insertError);
      setError(insertError.message);
      setSaving(false);
      return;
    }

    setSuccess("Event created successfully.");

    setTitle("");
    setEventDate("");
    setLocation("");
    setDescription("");
    setImageUrl("");
    setPublished(true);

    setSaving(false);
  };

  return (
    <main className="admin-form-page">
      <div className="admin-form-container">

        <button
          type="button"
          className="admin-back-button"
          onClick={() => navigate("/admin/events")}
        >
          ← Back to Events
        </button>

        <div className="admin-form-header">
          <span className="admin-eyebrow">
            EVENTS
          </span>

          <h1>
            Add a new event.
          </h1>

          <p>
            Create an upcoming program, outreach activity,
            or community event for the Cash Empowerment
            Association website.
          </p>
        </div>

        <form
          className="admin-content-form"
          onSubmit={handleSubmit}
        >

          <div className="admin-form-group">
            <label htmlFor="event-title">
              Event Title
            </label>

            <input
              id="event-title"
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
            <label htmlFor="event-date">
              Event Date
            </label>

            <input
              id="event-date"
              type="date"
              value={eventDate}
              onChange={(event) =>
                setEventDate(event.target.value)
              }
              required
            />
          </div>


          <div className="admin-form-group">
            <label htmlFor="event-location">
              Location
            </label>

            <input
              id="event-location"
              type="text"
              value={location}
              onChange={(event) =>
                setLocation(event.target.value)
              }
              placeholder="e.g. Ashongman Estate"
            />
          </div>


          <div className="admin-form-group">
            <label htmlFor="event-description">
              Description
            </label>

            <textarea
              id="event-description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Describe the event..."
              rows="7"
            />
          </div>


          <div className="admin-form-group">
            <label htmlFor="event-image-url">
              Image URL
            </label>

            <input
              id="event-image-url"
              type="url"
              value={imageUrl}
              onChange={(event) =>
                setImageUrl(event.target.value)
              }
              placeholder="https://..."
            />

            <small className="admin-form-help">
              Optional. You can add an event image later.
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
                Publish immediately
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
                ? "Creating..."
                : "Create Event →"}
            </button>

          </div>

        </form>

      </div>
    </main>
  );
}

export default AddEvent;