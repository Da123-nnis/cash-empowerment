
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async (event) => {
    event.preventDefault();

    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    const { error: updateError } =
      await supabase.auth.updateUser({ password });

    setLoading(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setMessage("Password updated successfully. You can now sign in.");

    setTimeout(() => {
      navigate("/admin/login");
    }, 2000);
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-mark">CASH</div>

        <span className="admin-login-eyebrow">
          ACCOUNT RECOVERY
        </span>

        <h1>Set a new password.</h1>

        <p className="admin-login-description">
          Choose a new password for your administrator account.
        </p>

        <form onSubmit={handleReset}>
          <label htmlFor="new-password">New Password</label>

          <input
            id="new-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 8 characters"
            required
          />

          <label htmlFor="confirm-password">Confirm Password</label>

          <input
            id="confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Enter password again"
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
            disabled={loading}
            className="admin-login-button"
          >
            {loading ? "Updating..." : "Update Password →"}
          </button>
        </form>

        <p className="admin-login-footer">
          Cash Empowerment Association
        </p>
      </div>
    </main>
  );
}

export default ResetPassword;
