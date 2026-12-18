import { useState } from "react";
import { Link } from "react-router-dom";
import { resetPassword } from "../../services/authService";
import "./Auth.css";

function ForgotPassword() {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const email = formData.get("email");

      await resetPassword(email);

      setSuccessMessage(
        "If an account exists with this email, you'll receive a password reset link.",
      );
    } catch (error) {
      console.error("Password reset failed:", error.code);

      switch (error.code) {
        case "auth/invalid-email":
          setErrorMessage("Please enter a valid email address.");
          break;

        case "auth/too-many-requests":
          setErrorMessage("Too many attempts. Please try again later.");
          break;

        case "auth/network-request-failed":
          setErrorMessage(
            "Network error. Please check your internet connection.",
          );
          break;

        default:
          setErrorMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          JobNest
        </Link>

        <div className="auth-heading">
          <h1>Forgot Password?</h1>
          <p>
            Enter your email address and we'll send you a link to reset your
            password.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="resetEmail">Email Address</label>
            <input
              type="email"
              id="resetEmail"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </div>

          {errorMessage && (
            <p className="auth-error" role="alert">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p className="auth-success" role="status">
              {successMessage}
            </p>
          )}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "Sending Email..." : "Send Reset Link"}
          </button>
        </form>

        <p className="auth-switch">
          Remember your password? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
