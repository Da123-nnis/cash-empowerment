import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function AddGalleryItem() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [published, setPublished] = useState(true);
  const [image, setImage] = useState(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be smaller than 10MB.");
      return;
    }

    setError("");
    setImage(file);

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!image) {
      setError("Please select an image.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    const fileExtension =
      image.name.split(".").pop()?.toLowerCase() || "jpg";

    const safeName = image.name
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .toLowerCase();

    const filePath = `${Date.now()}-${safeName}.${fileExtension}`;

    // =====================================================
    // 1. UPLOAD IMAGE
    // =====================================================

    const { error: uploadError } = await supabase.storage
      .from("gallery")
      .upload(filePath, image, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error(
        "Gallery image upload error:",
        uploadError
      );

      setError(uploadError.message);
      setSaving(false);
      return;
    }

    // =====================================================
    // 2. GET PUBLIC URL
    // =====================================================

    const { data: publicUrlData } =
      supabase.storage
        .from("gallery")
        .getPublicUrl(filePath);

    const imageUrl = publicUrlData.publicUrl;

    // =====================================================
    // 3. CREATE DATABASE RECORD
    // =====================================================

    const { error: insertError } = await supabase
      .from("gallery")
      .insert({
        title: title.trim(),
        category: category.trim() || null,
        image_url: imageUrl,
        published,
      });

    if (insertError) {
      console.error(
        "Gallery database error:",
        insertError
      );

      // Remove uploaded file if database insert fails.
      await supabase.storage
        .from("gallery")
        .remove([filePath]);

      setError(insertError.message);
      setSaving(false);
      return;
    }

    setSuccess("Gallery image uploaded successfully.");

    setTitle("");
    setCategory("");
    setPublished(true);
    setImage(null);
    setPreviewUrl("");

    setSaving(false);

    setTimeout(() => {
      navigate("/admin/gallery");
    }, 800);
  };

  return (
    <main className="admin-form-page">
      <div className="admin-form-container">

        <button
          type="button"
          className="admin-back-button"
          onClick={() => navigate("/admin/gallery")}
        >
          ← Back to Gallery
        </button>

        <div className="admin-form-header">
          <span className="admin-eyebrow">
            GALLERY
          </span>

          <h1>
            Add a photo.
          </h1>

          <p>
            Upload a real photo from a Cash Empowerment
            Association activity, outreach program, or
            community event.
          </p>
        </div>

        <form
          className="admin-content-form"
          onSubmit={handleSubmit}
        >

          {/* IMAGE */}

          <div className="admin-form-group">

            <label htmlFor="gallery-image">
              Photo
            </label>

            <input
              id="gallery-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
            />

            <small className="admin-form-help">
              Maximum file size: 10MB.
            </small>

          </div>


          {/* PREVIEW */}

          {previewUrl && (
            <div className="admin-gallery-preview">

              <img
                src={previewUrl}
                alt="Selected gallery preview"
              />

            </div>
          )}


          {/* TITLE */}

          <div className="admin-form-group">

            <label htmlFor="gallery-title">
              Photo Title
            </label>

            <input
              id="gallery-title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="e.g. Community Outreach"
              required
            />

          </div>


          {/* CATEGORY */}

          <div className="admin-form-group">

            <label htmlFor="gallery-category">
              Category
            </label>

            <input
              id="gallery-category"
              type="text"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value)
              }
              placeholder="e.g. COMMUNITY"
            />

          </div>


          {/* PUBLISH */}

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
                Published photos can appear on the
                public website.
              </small>
            </span>

          </label>


          {/* MESSAGES */}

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


          {/* ACTIONS */}

          <div className="admin-form-actions">

            <button
              type="button"
              className="admin-secondary-button"
              onClick={() =>
                navigate("/admin/gallery")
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
                ? "Uploading..."
                : "Upload Photo →"}
            </button>

          </div>

        </form>

      </div>
    </main>
  );
}
export default AddGalleryItem;