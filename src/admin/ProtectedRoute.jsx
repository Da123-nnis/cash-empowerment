
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function ProtectedRoute({ children }) {
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loggedOut, setLoggedOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let mounted = true;

    const checkAdmin = async (session) => {
      if (!session) {
        if (mounted) {
          setLoggedOut(true);
          setAuthorized(false);
          setLoading(false);
        }
        return;
      }

      if (mounted) {
        setLoading(true);
        setLoggedOut(false);
        setErrorMessage("");
      }

      const { data, error } = await supabase
        .from("admins")
        .select("id")
        .eq("id", session.user.id)
        .maybeSingle();

      if (!mounted) return;

      if (error) {
        console.error("Admin authorization error:", error);
        setErrorMessage(error.message);
        setAuthorized(false);
      } else if (!data) {
        setErrorMessage(
          `No administrator record found for: ${session.user.email}`
        );
        setAuthorized(false);
      } else {
        setAuthorized(true);
        setErrorMessage("");
      }

      setLoading(false);
    };

    const initialize = async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) {
        setErrorMessage(error.message);
        setLoading(false);
        return;
      }

      await checkAdmin(session);
    };

    initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        checkAdmin(session);
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-loading-mark">CASH</div>
        <p>Checking secure access...</p>
      </div>
    );
  }

  if (loggedOut) {
    return <Navigate to="/admin/login" replace />;
  }

  if (!authorized) {
    return (
      <div className="admin-loading">
        <h2>Access Denied</h2>
        <p>
          {errorMessage ||
            "This account is not authorized to access administration."}
        </p>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
