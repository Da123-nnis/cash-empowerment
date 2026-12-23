
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Videos() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("videos")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (fetchError) {
      console.error("Videos fetch error:", fetchError);
      setError("We couldn't load our videos. Please try again.");
      setLoading(false);
      return;
    }

    setVideos(data || []);
    setLoading(false);
  };

  const getVideoUrl = (filePath) => {
    const { data } = supabase.storage
      .from("videos")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  return (
    <main className="public-gallery-page">

      {/* HERO */}

      <section className="public-gallery-hero">
        <div className="public-gallery-hero-container">
          <div className="public-gallery-hero-content">

            <span className="public-gallery-badge">
              OUR STORIES IN MOTION
            </span>

            <h1>
              Video Stories.
            </h1>

            <p>
              See the people, activities, and community
              impact behind the work of Cash Empowerment
              Association. Every story represents a step
              towards positive change.
            </p>

          </div>
        </div>
      </section>

      {/* VIDEO INTRODUCTION */}

      <section className="public-gallery-story">
        <div className="public-gallery-container">

          <span className="public-gallery-number">
            BEYOND WORDS
          </span>

          <div className="public-gallery-section-heading">
            <h2>
              Real people. Real experiences. Real impact.
            </h2>

            <p>
              Explore moments from our programmes,
              outreach activities, and community
              initiatives through video.
            </p>
          </div>

        </div>
      </section>

      {/* VIDEOS */}

      <section className="public-gallery-photos">
        <div className="public-gallery-container">

          {loading ? (
            <div className="public-gallery-state">
              <h2>Loading video stories...</h2>
              <p>Please wait while we bring you our stories.</p>
            </div>
          ) : error ? (
            <div className="public-gallery-state">
              <h2>Something went wrong.</h2>
              <p>{error}</p>

              <button
                type="button"
                className="public-gallery-cta-button"
                onClick={loadVideos}
              >
                Try Again
              </button>
            </div>
          ) : videos.length === 0 ? (
            <div className="public-gallery-state">
              <h2>Our video stories are coming soon.</h2>
              <p>
                We're preparing videos showcasing our
                activities and community impact.
                Please check back soon.
              </p>
            </div>
          ) : (
            <div className="public-gallery-grid">

              {videos.map((item, index) => (
                <article
                  key={item.id}
                  className="public-gallery-card"
                >

                  <div className="public-gallery-image">
                    <video
                      src={getVideoUrl(item.file_path)}
                      controls
                      preload="metadata"
                      playsInline
                      aria-label={item.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />

                    <span className="public-gallery-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="public-gallery-overlay">
                    <span>
                      VIDEO STORY
                    </span>

                    <h3>{item.title}</h3>

                    {item.description && (
                      <p>{item.description}</p>
                    )}
                  </div>

                </article>
              ))}

            </div>
          )}

        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="public-gallery-cta">
        <div className="public-gallery-cta-inner">

          <span className="public-gallery-number">
            BE PART OF THE STORY
          </span>

          <h2>
            Together, we can create more meaningful stories.
          </h2>

          <p>
            Support our work and help us make a lasting
            difference in communities.
          </p>

          <Link
            to="/get-involved"
            className="public-gallery-cta-button"
          >
            Get Involved →
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Videos;
