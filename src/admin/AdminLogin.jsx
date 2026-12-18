
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    navigate("/admin");
  };

  const handleForgotPassword = async () => {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Enter your administrator email first.");
      return;
    }

    setResetLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo:
          "https://cash-empowerment.vercel.app/admin/reset-password",
      }
    );

    setResetLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage("Password recovery email sent. Check your inbox.");
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-mark">CASH</div>

        <span className="admin-login-eyebrow">
          ADMINISTRATION
        </span>

        <h1>Welcome back.</h1>

        <p className="admin-login-description">
          Sign in to manage Cash Empowerment Association.
        </p>

        <form onSubmit={handleLogin}>
          <label htmlFor="admin-email">Email</label>

          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Admin email"
            required
          />

          <label htmlFor="admin-password">Password</label>

          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            required
          />

          {error && (
            <div className="admin-login-error">{error}</div>
          )}

          {message && (
            <p role="status">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading || resetLoading}
            className="admin-login-button"
          >
            {loading ? "Signing in..." : "Sign In →"}
          </button>
        </form>

        <button
          type="button"
          onClick={handleForgotPassword}
          disabled={resetLoading}
          className="activity-link"
          style={{
            marginTop: "18px",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          {resetLoading ? "Sending..." : "Forgot Password?"}
        </button>

        <p className="admin-login-footer">
          Cash Empowerment Association
        </p>
      </div>
    </main>
  );
}

export default AdminLogin;
