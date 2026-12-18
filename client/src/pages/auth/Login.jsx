// import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
// import { loginUser } from "../../services/authService";
// import "./Auth.css";

// function Login() {
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formData = new FormData(e.currentTarget);

//     const email = formData.get("email");
//     const password = formData.get("password");

//     try {
//       const user = await loginUser(email, password);

//       console.log("Login successful:", user.displayName);

//       navigate("/");
//     } catch (error) {
//       console.error("Login failed:", error.message);
//     }
//   };

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <Link to="/" className="auth-logo">
//           JobNest
//         </Link>

//         <div className="auth-heading">
//           <h1>Welcome back!</h1>
//           <p>Log in to continue to JobNest.</p>
//         </div>

//         <form className="auth-form" onSubmit={handleSubmit}>
//           <div className="auth-field">
//             <label htmlFor="loginEmail">Email Address</label>
//             <input
//               type="email"
//               id="loginEmail"
//               name="email"
//               placeholder="Enter your email"
//               autoComplete="email"
//               required
//             />
//           </div>

//           <div className="auth-field">
//             <label htmlFor="loginPassword">Password</label>
//             <input
//               type="password"
//               id="loginPassword"
//               name="password"
//               placeholder="Enter your password"
//               required
//             />
//           </div>

//           <div className="auth-forgot">
//             <Link to="/forgot-password">Forgot Password?</Link>
//           </div>

//           <button type="submit" className="auth-submit">
//             Log In
//           </button>
//         </form>

//         <p className="auth-switch">
//           Don't have an account? <Link to="/register">Register</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;

// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { loginUser } from "../../services/authService";
// import "./Auth.css";

// function Login() {
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setErrorMessage("");
//     setLoading(true);

//     const formData = new FormData(e.currentTarget);

//     const email = formData.get("email");
//     const password = formData.get("password");

//     try {
//       const user = await loginUser(email, password);

//       console.log("Login successful:", user.displayName);

//       navigate("/");
//     } catch (error) {
//       console.error("Login failed:", error.code);

//       switch (error.code) {
//         case "auth/invalid-credential":
//           setErrorMessage("Incorrect email or password.");
//           break;

//         case "auth/invalid-email":
//           setErrorMessage("Please enter a valid email address.");
//           break;

//         case "auth/user-disabled":
//           setErrorMessage("This account has been disabled.");
//           break;

//         case "auth/too-many-requests":
//           setErrorMessage("Too many failed attempts. Please try again later.");
//           break;

//         case "auth/network-request-failed":
//           setErrorMessage(
//             "Network error. Please check your internet connection.",
//           );
//           break;

//         default:
//           setErrorMessage("Login failed. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <Link to="/" className="auth-logo">
//           JobNest
//         </Link>

//         <div className="auth-heading">
//           <h1>Welcome back!</h1>
//           <p>Log in to continue to JobNest.</p>
//         </div>

//         <form className="auth-form" onSubmit={handleSubmit}>
//           <div className="auth-field">
//             <label htmlFor="loginEmail">Email Address</label>
//             <input
//               type="email"
//               id="loginEmail"
//               name="email"
//               placeholder="Enter your email"
//               autoComplete="email"
//               required
//             />
//           </div>

//           <div className="auth-field">
//             <label htmlFor="loginPassword">Password</label>
//             <input
//               type="password"
//               id="loginPassword"
//               name="password"
//               placeholder="Enter your password"
//               autoComplete="current-password"
//               required
//             />
//           </div>

//           {errorMessage && (
//             <p className="auth-error" role="alert">
//               {errorMessage}
//             </p>
//           )}

//           <div className="auth-forgot">
//             <Link to="/forgot-password">Forgot Password?</Link>
//           </div>

//           <button type="submit" className="auth-submit" disabled={loading}>
//             {loading ? "Logging In..." : "Log In"}
//           </button>
//         </form>

//         <p className="auth-switch">
//           Don't have an account? <Link to="/register">Register</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;

import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { Bookmark, BriefcaseBusiness } from "lucide-react";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const action = location.state?.action;

  const redirectTo = location.state?.from || "/";

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const authMessages = {
    save: {
      title: "Want to save a job?",
      message: "Please log in to save a job.",
      icon: Bookmark,
    },
    track: {
      title: "Want to track your job?",
      message: "Please log in to track your job applications.",
      icon: BriefcaseBusiness,
    },
    "view-application": {
      title: "Want to view your applications?",
      message: "Please log in to view your tracked job applications.",
      icon: BriefcaseBusiness,
    },
    "view-saved-jobs": {
      title: "Want to see your saved jobs?",
      message: "Please log in to view the jobs you've saved.",
      icon: Bookmark,
    },

    "view-tracked-jobs": {
      title: "Want to see your tracked jobs?",
      message:
        "Please log in to view and manage your tracked job applications.",
      icon: BriefcaseBusiness,
    },
  };

  const authInfo = authMessages[action];

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const user = await loginUser(email, password);

      console.log("Login successful:", user.displayName);

      navigate(redirectTo, { replace: true });
    } catch (error) {
      console.error("Login failed:", error.code);

      switch (error.code) {
        case "auth/invalid-credential":
          setErrorMessage("Incorrect email or password.");
          break;

        case "auth/invalid-email":
          setErrorMessage("Please enter a valid email address.");
          break;

        case "auth/user-disabled":
          setErrorMessage("This account has been disabled.");
          break;

        case "auth/too-many-requests":
          setErrorMessage("Too many failed attempts. Please try again later.");
          break;

        case "auth/network-request-failed":
          setErrorMessage(
            "Network error. Please check your internet connection.",
          );
          break;

        default:
          setErrorMessage("Login failed. Please try again.");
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
          <h1>Welcome back!</h1>
          <p>Log in to continue to JobNest.</p>
        </div>

        {authInfo && (
          <div className="auth-info">
            <div className="auth-info-heading">
              <authInfo.icon size={18} />
              <h3>{authInfo.title}</h3>
            </div>

            <p>{authInfo.message}</p>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="loginEmail">Email Address</label>
            <input
              type="email"
              id="loginEmail"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="loginPassword">Password</label>
            <input
              type="password"
              id="loginPassword"
              name="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
          </div>

          {errorMessage && (
            <p className="auth-error" role="alert">
              {errorMessage}
            </p>
          )}

          <div className="auth-forgot">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "Logging In..." : "Log In"}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <Link to="/register" state={{ from: redirectTo, action }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
