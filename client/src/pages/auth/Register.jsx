import { Link, useLocation, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/authService";
import { useState } from "react";
import "./Auth.css";

function Register() {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || "/";
  const action = location.state?.action;

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const user = await registerUser(fullName, email, password);

      console.log("Registration successful:", user);
      console.log("Full Name:", user.displayName);
      console.log("Email:", user.email);
      console.log("UID:", user.uid);

      navigate(redirectTo, { replace: true });
    } catch (error) {
      console.error("Registration failed:", error.code);

      switch (error.code) {
        case "auth/email-already-in-use":
          setErrorMessage("This email is already registered.");
          break;

        case "auth/invalid-email":
          setErrorMessage("Please enter a valid email address.");
          break;

        case "auth/weak-password":
          setErrorMessage("Please choose a stronger password.");
          break;

        case "auth/network-request-failed":
          setErrorMessage(
            "Network error. Please check your internet connection.",
          );
          break;

        default:
          setErrorMessage("Registration failed. Please try again.");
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
          <h1>Create your account</h1>
          <p>Join JobNest and discover new opportunities.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="registerEmail">Email Address</label>
            <input
              type="email"
              id="registerEmail"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="registerPassword">Password</label>
            <input
              type="password"
              id="registerPassword"
              name="password"
              placeholder="Create a password"
              minLength={6}
              required
            />
          </div>

          {errorMessage && (
            <p className="auth-error" role="alert">
              {errorMessage}
            </p>
          )}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link to="/login" state={{ from: redirectTo, action }}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
