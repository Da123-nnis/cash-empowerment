
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function AddVideo() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [published, setPublished] = useState(true);
  const [video, setVideo] = useState(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  const handleVideoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "video/mp4",
      "video/webm",
      "video/quicktime",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select an MP4, WebM, or MOV video.");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setError("Video must not exceed 50MB.");
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const objectUrl = URL.createObjectURL(file);

    setError("");
    setVideo(file);
    setPreviewUrl(objectUrl);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!video) {
      setError("Please select a video.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    const fileExtension =
      video.name.split(".").pop()?.toLowerCase() || "mp4";

    const safeName = video.name
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .toLowerCase();

    const filePath = `${Date.now()}-${safeName}.${fileExtension}`;

    // 1. Upload video
    const { error: uploadError } = await supabase.storage
      .from("videos")
      .upload(filePath, video, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Video upload error:", uploadError);
      setError(uploadError.message);
      setSaving(false);
      return;
    }

    // 2. Get public URL
    const { data: publicUrlData } = supabase.storage
      .from("videos")
      .getPublicUrl(filePath);

    const videoUrl = publicUrlData.publicUrl;

    // 3. Create database record
    const { error: insertError } = await supabase
      .from("videos")
      .insert({
        title: title.trim(),
        description: description.trim() || null,
        file_path: filePath,
        published,
      });

    if (insertError) {
      console.error("Video database error:", insertError);

      await supabase.storage
        .from("videos")
        .remove([filePath]);

      setError(insertError.message);
      setSaving(false);
      return;
    }

    setSuccess("Video uploaded successfully.");

    setTitle("");
    setDescription("");
    setPublished(true);
    setVideo(null);

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setPreviewUrl("");
    setSaving(false);

    setTimeout(() => {
      navigate("/admin/videos");
    }, 800);
  };

  return (
    <main className="admin-form-page">
      <div className="admin-form-container">

        <button
          type="button"
          className="admin-back-button"
          onClick={() => navigate("/admin/videos")}
        >
          ← Back to Videos
        </button>

        <div className="admin-form-header">
          <span className="admin-eyebrow">
            VIDEO MANAGEMENT
          </span>

          <h1>Add a video.</h1>

          <p>
            Share video stories from Cash Empowerment
            Association activities, outreach programmes,
            and community events.
          </p>
        </div>

        <form
          className="admin-content-form"
          onSubmit={handleSubmit}
        >

          <div className="admin-form-group">
            <label htmlFor="video-file">
              Video File
            </label>

            <input
              id="video-file"
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={handleVideoChange}
              required
            />

            <small className="admin-form-help">
              Accepted formats: MP4, WebM, MOV.
              Maximum size: 50MB.
            </small>
          </div>

          {previewUrl && (
            <div className="admin-gallery-preview">
              <video
                src={previewUrl}
                controls
                style={{
                  width: "100%",
                  borderRadius: "12px",
                }}
              />
            </div>
          )}

          <div className="admin-form-group">
            <label htmlFor="video-title">
              Video Title
            </label>

            <input
              id="video-title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="e.g. Community Outreach Programme"
              required
            />
          </div>

          <div className="admin-form-group">
            <label htmlFor="video-description">
              Description
            </label>

            <textarea
              id="video-description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Describe this video..."
              rows="5"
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
                Published videos can appear on the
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
              onClick={() => navigate("/admin/videos")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="admin-primary-button"
              disabled={saving}
            >
              {saving ? "Uploading..." : "Upload Video →"}
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}

export default AddVideo;
