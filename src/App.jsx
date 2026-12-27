import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import About from "./pages/About";
import OurWork from "./pages/OurWork";
import Activities from "./pages/Activities";
import Gallery from "./pages/Gallery";
import Videos from "./pages/Videos";
import GetInvolved from "./pages/GetInvolved";
import Contact from "./pages/Contact";
import Donate from "./pages/Donate";
import AdminLogin from "./admin/AdminLogin";
import ProtectedRoute from "./admin/ProtectedRoute";
import AdminDashboard from "./admin/AdminDashboard";
import AddActivity from "./admin/AddActivity";
import ActivitiesManager from "./admin/ActivitiesManager";
import AdminLayout from "./admin/AdminLayout";
import EditActivity from "./admin/EditActivity";
import EventsManager from "./admin/EventsManager";
import AddEvent from "./admin/AddEvent";
import EditEvent from "./admin/EditEvent";
import GalleryManager from "./admin/GalleryManager";
import AddGalleryItem from "./admin/AddGalleryItem";
import VideosManager from "./admin/VideosManager";
import AddVideo from "./admin/AddVideo";
import { supabase } from "./lib/supabase";
import ResetPassword from "./admin/ResetPassword";

function HomeActivities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("activities")
      .select("id, title, category, description, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(6);

    if (fetchError) {
      console.error("Home activities fetch error:", fetchError);
      setError("We couldn't load our latest activities right now.");
      setLoading(false);
      return;
    }

    setActivities(data || []);
    setLoading(false);
  };

  return (
    <>
      {loading ? (
        <article className="activity-card">
          <div className="activity-image-placeholder activity-community">
            <span>LOADING</span>
          </div>

          <div className="activity-content">
            <span className="activity-category">
              COMMUNITY IMPACT
            </span>

            <h3>Loading Activities</h3>

            <p>
              We are getting the latest activities
              from Cash Empowerment Association.
            </p>
          </div>
        </article>
      ) : error ? (
        <article className="activity-card">
          <div className="activity-image-placeholder activity-community">
            <span>ERROR</span>
          </div>

          <div className="activity-content">
            <span className="activity-category">
              COMMUNITY IMPACT
            </span>

            <h3>Unable to Load Activities</h3>

            <p>{error}</p>

            <button
              type="button"
              className="activity-link"
              onClick={loadActivities}
            >
              Try Again →
            </button>
          </div>
        </article>
      ) : activities.length === 0 ? (
        <article className="activity-card">
          <div className="activity-image-placeholder activity-community">
            <span>COMING SOON</span>
          </div>

          <div className="activity-content">
            <span className="activity-category">
              COMMUNITY IMPACT
            </span>

            <h3>Activities Coming Soon</h3>

            <p>
              Our latest community activities will
              appear here.
            </p>

            <Link
              to="/activities"
              className="activity-link"
            >
              Explore Activities →
            </Link>
          </div>
        </article>
      ) : (
        activities.map((activity) => (
          <article
            key={activity.id}
            className="activity-card"
          >
            <div className="activity-image-placeholder activity-community">
              <span>
                {activity.category || "COMMUNITY"}
              </span>
            </div>

            <div className="activity-content">
              <span className="activity-category">
                {activity.category || "COMMUNITY IMPACT"}
              </span>

              <h3>{activity.title}</h3>

              <p>
                {activity.description ||
                  "Supporting people and communities through meaningful action."}
              </p>

              <Link
                to="/activities"
                className="activity-link"
              >
                Learn More →
              </Link>
            </div>
          </article>
        ))
      )}
    </>
  );
}
function HomeGallery() {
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
      .order("created_at", { ascending: false })
      .limit(6);

    if (fetchError) {
      console.error("Home gallery fetch error:", fetchError);
      setError("We couldn't load our latest gallery photos right now.");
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

  if (loading) {
    return (
      <article className="gallery-item gallery-featured">
        <div className="gallery-placeholder gallery-one">
          <div className="gallery-placeholder-content">
            <span>LOADING</span>
            <strong>Loading Gallery</strong>
          </div>
        </div>
      </article>
    );
  }

  if (error) {
    return (
      <article className="gallery-item gallery-featured">
        <div className="gallery-placeholder gallery-one">
          <div className="gallery-placeholder-content">
            <span>ERROR</span>
            <strong>Unable to Load Gallery</strong>
          </div>
        </div>
      </article>
    );
  }

  if (gallery.length === 0) {
    return (
      <article className="gallery-item gallery-featured">
        <div className="gallery-placeholder gallery-one">
          <div className="gallery-placeholder-content">
            <span>COMING SOON</span>
            <strong>Gallery Updates Coming Soon</strong>
          </div>
        </div>
      </article>
    );
  }

  return (
    <>
      {gallery.map((item, index) => {
        const imageUrl = getImageUrl(item);

        return (
          <article
            key={item.id}
            className={
              index === 0
                ? "gallery-item gallery-featured"
                : "gallery-item"
            }
          >
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={
                  item.title ||
                  "Cash Empowerment Association activity"
                }
                className="gallery-home-image"
              />
            ) : (
              <div className="gallery-placeholder gallery-one">
                <div className="gallery-placeholder-content">
                  <span>
                    {item.category || "COMMUNITY"}
                  </span>

                  <strong>
                    {item.title || "Community Activity"}
                  </strong>
                </div>
              </div>
            )}

            {imageUrl && (
              <div className="gallery-placeholder-content gallery-home-overlay">
                <span>
                  {item.category || "COMMUNITY"}
                </span>

                <strong>
                  {item.title || "Community Activity"}
                </strong>
              </div>
            )}
          </article>
        );
      })}
    </>
  );
}

function HomeEvents() {
   
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    // ...
  };

  const formatDate = (date) => {
    // ...
  };
console.log("HOME EVENTS DATA:", events);
  return (
    <div className="events-grid">

      {loading ? (
        <article className="event-card event-empty">
          <div className="event-icon">📅</div>

          <div className="event-card-content">
            <span className="event-status">
              LOADING
            </span>

            <h3>
              Loading Upcoming Events
            </h3>

            <p>
              We are getting the latest events and
              programs from Cash Empowerment Association.
            </p>
          </div>
        </article>
      ) : error ? (
        <article className="event-card event-empty">
          <div className="event-icon">⚠️</div>

          <div className="event-card-content">
            <span className="event-status">
              ERROR
            </span>

            <h3>
              Unable to Load Events
            </h3>

            <p>
              {error}
            </p>

            <button
              type="button"
              className="event-button"
              onClick={loadEvents}
            >
              Try Again →
            </button>
          </div>
        </article>
      ) : events.length === 0 ? (
        <article className="event-card event-empty">
          <div className="event-icon">📅</div>

          <div className="event-card-content">
            <span className="event-status">
              COMING SOON
            </span>

            <h3>
              Upcoming Programs & Activities
            </h3>

            <p>
              New events and community programs will
              be announced here. Check back soon for
              updates from Cash Empowerment Association.
            </p>
          </div>
        </article>
      ) : (
        events.map((event, index) => (
          <article
            key={event.id}
            className={`event-card ${
              index === 0
                ? "event-highlight"
                : "event-donation"
            }`}
          >
            <div className="event-icon">
              📅
            </div>

            <div className="event-card-content">

              <span className="event-status">
                {(event.category || "EVENT").toUpperCase()}
              </span>

              <time className="event-date">
                {formatDate(event.event_date)}
              </time>

              <h3>
                {event.title}
              </h3>

              <p>
                {event.description ||
                  "Join Cash Empowerment Association for this upcoming community event."}
              </p>

              {event.location && (
                <span className="event-location">
                  📍 {event.location}
                </span>
              )}

            </div>
          </article>
        ))
      )}

    </div>
  );
}
function Home() {
  return (
    <main className="cash-home">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="cash-hero">
        <div className="cash-hero-orb cash-hero-orb-one" />
        <div className="cash-hero-orb cash-hero-orb-two" />

        <div className="cash-hero-watermark" aria-hidden="true">
          <img src="/logo/cash-logo.png" alt="" />
        </div>

        <div className="cash-hero-inner">
          <div className="cash-hero-copy">
            <p className="cash-kicker">CASH EMPOWERMENT ASSOCIATION</p>


            <h1 className="cash-hero-title">
              <span className="cash-title-cash">CASH</span>
              <span className="cash-title-empowerment">EMPOWERMENT</span>
              <span className="cash-title-empowering">EMPOWERING PEOPLE</span>
            </h1>

            <div className="cash-hero-slogan">
              <span>NKABOM NA 3YƐ</span>
            </div>

            <p className="cash-hero-description">
              Empowering individuals, supporting vulnerable people, and
              strengthening communities through practical assistance,
              compassion, and collective action.
            </p>

            <div className="cash-hero-actions">
              <Link to="/get-involved" className="cash-btn cash-btn-primary">
                Get Involved <span>↗</span>
              </Link>

              <Link to="/donate" className="cash-btn cash-btn-ghost">
                Support Our Work
              </Link>
            </div>
          </div>

          <div className="cash-hero-side">
            <div className="cash-hero-side-line" />
            <p>PEOPLE</p>
            <p>COMMUNITY</p>
            <p>EMPOWERMENT</p>
            <span>01 — 03</span>
          </div>
        </div>

        <div className="cash-hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="cash-scroll-line" />
          <span>GHANA</span>
        </div>
      </section>

      {/* =========================================================
          INTRO / IMPACT
      ========================================================= */}
      <section className="cash-intro">
        <div className="cash-shell cash-intro-grid">
          <div className="cash-section-marker">
            <span>01</span>
            <span>WHO WE ARE</span>
          </div>

          <div className="cash-intro-main">
            <p className="cash-eyebrow">A COMMUNITY-FOCUSED ASSOCIATION</p>

            <h2>
              We believe every person deserves
              <em> dignity, opportunity,</em> and support.
            </h2>

            <p className="cash-body">
              Cash Empowerment Association is committed to empowering
              individuals, supporting vulnerable people, and contributing
              to the social and economic well-being of communities.
            </p>

            <Link to="/about" className="cash-text-link">
              Discover our story <span>→</span>
            </Link>
          </div>

          <div className="cash-intro-statement">
            <span className="cash-statement-mark">“</span>
            <p>
              Real people. Real needs.
              <strong> Real community action.</strong>
            </p>
            <span className="cash-statement-rule" />
            <small>NKABOM NA 3YƐ</small>
          </div>
        </div>
      </section>

      {/* =========================================================
          MISSION / VISION
      ========================================================= */}
      <section className="cash-purpose">
        <div className="cash-shell">
          <div className="cash-section-head">
            <div>
              <p className="cash-eyebrow">OUR PURPOSE</p>
              <h2>From assistance to empowerment.</h2>
            </div>
            <p>
              We combine immediate support with initiatives that help
              individuals and communities move toward a stronger future.
            </p>
          </div>

          <div className="cash-purpose-grid">
            <article className="cash-purpose-card cash-purpose-dark">
              <span className="cash-card-number">01</span>
              <p className="cash-card-label">OUR MISSION</p>
              <h3>Supporting people. Empowering futures.</h3>
              <p>
                Providing accessible and affordable assistance to less
                privileged and vulnerable people, addressing hunger,
                empowering members to achieve financial goals, and
                contributing to community well-being.
              </p>
              <Link to="/about" className="cash-card-link">
                Our mission <span>↗</span>
              </Link>
            </article>

            <article className="cash-purpose-card cash-purpose-light">
              <span className="cash-card-number">02</span>
              <p className="cash-card-label">OUR VISION</p>
              <h3>Empowered people. Stronger communities.</h3>
              <p>
                Becoming a leading assisting partner that supports
                individuals and communities through sustainable assistance
                and practical community initiatives.
              </p>
              <Link to="/our-work" className="cash-card-link">
                Our work <span>↗</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================
          AREAS OF WORK
      ========================================================= */}
      <section className="cash-work">
        <div className="cash-shell">
          <div className="cash-section-head cash-section-head-work">
            <div>
              <p className="cash-eyebrow">WHERE WE MAKE AN IMPACT</p>
              <h2>Our work has a human face.</h2>
            </div>

            <Link to="/our-work" className="cash-outline-link">
              Explore all our work <span>↗</span>
            </Link>
          </div>

          <div className="cash-work-grid">
            <Link to="/our-work" className="cash-work-item cash-work-featured">
              <span>01</span>
              <div>
                <small>COMMUNITY</small>
                <h3>Community Assistance</h3>
                <p>
                  Responding to local needs with practical support and
                  community-centered assistance.
                </p>
              </div>
              <b>↗</b>
            </Link>

            <Link to="/our-work" className="cash-work-item">
              <span>02</span>
              <div>
                <small>EMPOWERMENT</small>
                <h3>Women Empowerment</h3>
                <p>
                  Supporting opportunities that help women pursue greater
                  independence and a better future.
                </p>
              </div>
              <b>↗</b>
            </Link>

            <Link to="/our-work" className="cash-work-item">
              <span>03</span>
              <div>
                <small>CHILDREN</small>
                <h3>Vulnerable Children</h3>
                <p>
                  Supporting less privileged and vulnerable children through
                  donations and community assistance.
                </p>
              </div>
              <b>↗</b>
            </Link>

            <Link to="/our-work" className="cash-work-item">
              <span>04</span>
              <div>
                <small>FOOD SECURITY</small>
                <h3>Hunger & Feeding Support</h3>
                <p>
                  Contributing to efforts that address hunger within
                  communities and neighborhoods.
                </p>
              </div>
              <b>↗</b>
            </Link>

            <Link to="/our-work" className="cash-work-item">
              <span>05</span>
              <div>
                <small>HEALTH</small>
                <h3>Hospital Bill Assistance</h3>
                <p>
                  Supporting people facing hospital-related financial
                  challenges where assistance can help.
                </p>
              </div>
              <b>↗</b>
            </Link>

            <Link to="/our-work" className="cash-work-item cash-work-accent">
              <span>06</span>
              <div>
                <small>ECONOMIC WELL-BEING</small>
                <h3>Financial Empowerment</h3>
                <p>
                  Helping members work toward financial goals and a stronger
                  economic future.
                </p>
              </div>
              <b>↗</b>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          LIVE ACTIVITIES
      ========================================================= */}
      <section className="cash-activities">
        <div className="cash-shell">
          <div className="cash-section-head">
            <div>
              <p className="cash-eyebrow">COMMUNITY IN ACTION</p>
              <h2>What we're doing.</h2>
            </div>
            <Link to="/activities" className="cash-outline-link">
              View activities <span>↗</span>
            </Link>
          </div>

          <div className="cash-live-grid">
            <div className="cash-live-copy">
              <span className="cash-live-tag">LATEST FROM CASH</span>
              <h3>
                Every activity begins with a
                <em> person.</em>
              </h3>
              <p>
                Follow our outreach, assistance, empowerment, and community
                initiatives as they happen.
              </p>
              <Link to="/activities" className="cash-text-link">
                See our activities <span>→</span>
              </Link>
            </div>

            <div className="cash-live-feed">
              <HomeActivities />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          EVENTS
      ========================================================= */}
      <section className="cash-events">
        <div className="cash-shell">
          <div className="cash-events-top">
            <div>
              <p className="cash-eyebrow">STAY CONNECTED</p>
              <h2>Upcoming events.</h2>
            </div>
            <Link to="/activities" className="cash-text-link">
              View all <span>→</span>
            </Link>
          </div>

          <div className="cash-event-feed">
            <HomeEvents />
          </div>
        </div>
      </section>

      {/* =========================================================
          LEADERSHIP
      ========================================================= */}
      <section className="cash-leadership">
        <div className="cash-shell">
          <div className="cash-section-head">
            <div>
              <p className="cash-eyebrow">THE PEOPLE BEHIND THE MISSION</p>
              <h2>Leadership with purpose.</h2>
            </div>
            <Link to="/contact" className="cash-outline-link">
              Connect with us <span>↗</span>
            </Link>
          </div>

          <div className="cash-leader-feature">
            <div className="cash-leader-photo">
              <img
                src="/leadership/nana-hemaa.png"
                alt="Nana Hemaa Aka Mama Cash"
              />
            </div>

            <div className="cash-leader-copy">
              <span>PRESIDENT</span>
              <h3>Nana Hemaa Aka Mama Cash</h3>
              <p>
                Leading Cash Empowerment Association in its commitment to
                empowering individuals, supporting communities, and helping
                people in need.
              </p>
              <Link to="/contact" className="cash-text-link">
                Contact the association <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}
      <section className="cash-final-cta">
        <div className="cash-cta-watermark" aria-hidden="true">
          <img src="/logo/cash-logo.png" alt="" />
        </div>

        <div className="cash-shell cash-cta-inner">
          <p className="cash-eyebrow cash-eyebrow-light">NKABOM NA 3YƐ</p>
          <h2>
            There is strength
            <br />
            in <em>together.</em>
          </h2>
          <p>
            Give your time. Give your support. Help strengthen the people
            and communities around us.
          </p>

          <div className="cash-cta-actions">
            <Link to="/get-involved" className="cash-btn cash-btn-white">
              Get Involved <span>↗</span>
            </Link>
            <Link to="/donate" className="cash-btn cash-btn-transparent">
              Support Our Work
            </Link>
          </div>
        </div>
      </section>

  
      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="cash-footer">
        <div className="cash-shell cash-footer-grid">

          <div className="cash-footer-brand">
            <img
              src="/logo/cash-logo.png"
              alt="Cash Empowerment Association"
            />
            <p>
              Empowering people, supporting communities, and building better
              futures.
            </p>
            <strong>NKABOM NA 3YƐ</strong>
          </div>

       
<div className="cash-footer-column">
  <span>EXPLORE</span>
  <Link to="/">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/our-work">Our Work</Link>
  <Link to="/activities">Activities</Link>
  <Link to="/gallery">Gallery</Link>
  <Link to="/videos">Videos</Link>
</div>

          <div className="cash-footer-column">
            <span>GET INVOLVED</span>
            <Link to="/get-involved">Become a Member</Link>
            <Link to="/get-involved">Volunteer</Link>
            <Link to="/donate">Support Our Work</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          <div className="cash-footer-column">
            <span>CONTACT</span>
            <a href="tel:0544180001">054 418 0001</a>
            <span className="cash-footer-muted">Ashongman Estate</span>
            <span className="cash-footer-muted">
              Cash Empowerment Association
            </span>

            <Link to="/admin/login">Admin Login →</Link>
          </div>

        </div>

        <div className="cash-shell cash-footer-bottom">
          <span>
            © {new Date().getFullYear()} Cash Empowerment Association.
          </span>
          <span>NKABOM NA 3YƐ</span>
        </div>
      </footer>

    </main>
  );
}

function App() {

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("cash-theme");

    return savedTheme === "dark";
  });
  


  useEffect(() => {

    localStorage.setItem(
      "cash-theme",
      darkMode ? "dark" : "light"
    );

  }, [darkMode]);


  const toggleDarkMode = () => {
    setDarkMode((current) => !current);
  };


  return (
    <BrowserRouter>

      <div
        className={
          darkMode
            ? "app-shell dark-mode"
            : "app-shell"
        }
      >

        <Navbar
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />


        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-work" element={<OurWork />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/donate" element={<Donate />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
  path="/admin/reset-password"
  element={<ResetPassword />}
/>

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/events"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <EventsManager />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/events/new"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AddEvent />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/events/:id/edit"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <EditEvent />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/gallery"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <GalleryManager />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/gallery/new"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AddGalleryItem />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
  path="/admin/videos"
  element={
    <ProtectedRoute>
      <AdminLayout>
        <VideosManager />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/videos/new"
  element={
    <ProtectedRoute>
      <AdminLayout>
        <AddVideo />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

          <Route
            path="/admin/activities"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <ActivitiesManager />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/activities/new"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AddActivity />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/activities/:id/edit"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <EditActivity />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;