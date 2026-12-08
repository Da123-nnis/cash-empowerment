import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("gallery")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (fetchError) {
      console.error("Public gallery fetch error:", fetchError);
      setError("We couldn't load our gallery right now.");
      setLoading(false);
      return;
    }

    setGallery(data || []);
    setLoading(false);
  };

  const getImageUrl = (item) => {
    return (
      item.image_url ||
      item.url ||
      item.image ||
      item.photo_url ||
      ""
    );
  };

  return (
    <main className="public-gallery-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="public-gallery-hero">
        <div className="public-gallery-hero-container">

          <div className="public-gallery-hero-content">

            <p className="section-eyebrow">
              OUR GALLERY
            </p>

            <h1>
              Moments
              <br />
              <span>That Matter.</span>
            </h1>

            <p>
              A visual collection of the people,
              communities, activities, and moments
              that form part of the Cash Empowerment
              Association story.
            </p>

          </div>

          <div className="public-gallery-badge">
            <span>NKABOM</span>
            <strong>NA</strong>
            <span>3YƐ</span>
          </div>

        </div>
      </section>


      {/* =====================================================
          OUR STORY
      ===================================================== */}

      <section className="public-gallery-story">

        <div className="public-gallery-container">

          <div className="public-gallery-section-heading">

            <div>
              <span className="public-gallery-number">
                01
              </span>

              <span className="section-eyebrow">
                OUR STORY
              </span>

              <h2>
                Every Moment Tells
                <br />
                Part of the Story.
              </h2>
            </div>

            <p>
              Our work is about people. This gallery
              documents our activities, outreach programs,
              community initiatives, and moments that
              reflect our mission.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          PHOTO STORIES
      ===================================================== */}

      <section className="public-gallery-photos">

        <div className="public-gallery-container">

          <div className="public-gallery-section-heading">

            <div>
              <span className="public-gallery-number">
                02
              </span>

              <span className="section-eyebrow">
                PHOTO STORIES
              </span>

              <h2>
                Behind the
                <br />
                Mission.
              </h2>
            </div>

            <p>
              Real photographs from our activities
              and community work will appear here
              as they are published by the association.
            </p>

          </div>


          {/* LOADING */}

          {loading && (
            <div className="public-gallery-state">
              <span>LOADING</span>

              <h3>
                Loading our photo stories...
              </h3>
            </div>
          )}


          {/* ERROR */}

          {!loading && error && (
            <div className="public-gallery-state error">
              <span>ERROR</span>

              <h3>
                {error}
              </h3>

              <button
                type="button"
                onClick={loadGallery}
              >
                Try Again →
              </button>
            </div>
          )}


          {/* EMPTY */}

          {!loading &&
            !error &&
            gallery.length === 0 && (
              <div className="public-gallery-state">

                <span>
                  COMING SOON
                </span>

                <h3>
                  Our photo stories
                  <br />
                  will appear here.
                </h3>

                <p>
                  As Cash Empowerment Association
                  carries out more activities, this
                  gallery will grow with real moments
                  from our work.
                </p>

              </div>
            )}


          {/* GALLERY */}

          {!loading &&
            !error &&
            gallery.length > 0 && (
              <div className="public-gallery-grid">

                {gallery.map((item, index) => {
                  const imageUrl = getImageUrl(item);

                  return (
                    <article
                      key={item.id}
                      className={
                        index === 0
                          ? "public-gallery-card featured"
                          : "public-gallery-card"
                      }
                    >

                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={
                            item.title ||
                            "Cash Empowerment Association activity"
                          }
                          className="public-gallery-image"
                        />
                      ) : (
                        <div className="public-gallery-image-fallback">
                          <span>
                            CASH EMPOWERMENT
                          </span>
                        </div>
                      )}

                      <div className="public-gallery-overlay">

                        <span>
                          {item.category ||
                            "COMMUNITY"}
                        </span>

                        <h3>
                          {item.title ||
                            "Community Activity"}
                        </h3>

                        {item.description && (
                          <p>
                            {item.description}
                          </p>
                        )}

                      </div>

                      <div className="public-gallery-index">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                    </article>
                  );
                })}

              </div>
            )}

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="public-gallery-cta">

        <div className="public-gallery-container">

          <div className="public-gallery-cta-inner">

            <div>

              <span>
                NKABOM NA 3YƐ
              </span>

              <h2>
                Real Moments.
                <br />
                Real People.
                <br />
                Real Impact.
              </h2>

              <p>
                Follow our journey through the stories
                and moments that matter to the communities
                we serve.
              </p>

            </div>

            <Link
              to="/get-involved"
              className="public-gallery-cta-button"
            >
              Get Involved →
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Gallery;