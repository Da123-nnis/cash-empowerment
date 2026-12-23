import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function AdminNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    if (path === "/admin") {
      return location.pathname === "/admin";
    }

    return location.pathname.startsWith(path);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login", { replace: true });
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-top">
        <span className="admin-sidebar-label">MENU</span>

        <nav className="admin-sidebar-nav">
          <Link
            to="/admin"
            className={
              isActive("/admin")
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <span>01</span>
            Dashboard
          </Link>

          <Link
            to="/admin/activities"
            className={
              isActive("/admin/activities")
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <span>02</span>
            Activities
          </Link>

          <Link
            to="/admin/events"
            className={
              isActive("/admin/events")
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <span>03</span>
            Events
          </Link>

          <Link
            to="/admin/gallery"
            className={
              isActive("/admin/gallery")
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <span>04</span>
            Gallery
          </Link>

          <Link
            to="/admin/videos"
            className={
              isActive("/admin/videos")
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <span>05</span>
            Videos
          </Link>
        </nav>
      </div>

      <div className="admin-sidebar-bottom">
        <Link
          to="/"
          target="_blank"
          rel="noreferrer"
          className="admin-sidebar-secondary"
        >
          View Website ↗
        </Link>

        <button
          type="button"
          className="admin-sidebar-signout"
          onClick={handleSignOut}
        >
          Sign Out →
        </button>
      </div>
    </aside>
  );
}

export default AdminNav;