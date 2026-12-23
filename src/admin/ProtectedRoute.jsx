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

    const checkAdmin = async () => {
      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        if (!session) {
          if (mounted) {
            setLoggedOut(true);
            setLoading(false);
          }
          return;
        }

        const { data, error } = await supabase
          .from("admins")
          .select("id")
          .eq("id", session.user.id)
          .maybeSingle();

        if (error) throw error;

        if (!mounted) return;

        if (data) {
          setAuthorized(true);
        } else {
          setErrorMessage(
            `No administrator record found for: ${session.user.email}`
          );
        }

        setLoading(false);
      } catch (error) {
        console.error("Admin authorization error:", error);

        if (mounted) {
          setErrorMessage(error.message);
          setLoading(false);
        }
      }
    };

    checkAdmin();

    return () => {
      mounted = false;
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