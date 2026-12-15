// import { NavLink, Link } from "react-router-dom";
// import jobnestLogo from "../assets/images/jobnest-header-desktop.png";
// import "./Header.css";
// import { Search, Bookmark, ClipboardList, UserRound } from "lucide-react";

// function Header() {
//   return (
//     <header id="jobnest-header">
//       <div id="header-logo-container">
//         <Link to="/" className="header-logo-link">
//           <img
//             src={jobnestLogo}
//             alt="jobnest header logo"
//             className="header-logo-img"
//           />
//         </Link>
//       </div>
//       <nav id="header-navbar-container" aria-label="Main navigation">
//         <ul id="header-nav-list">
//           <li>
//             <NavLink to="/" end className="header-nav-link">
//               <Search size={18} />
//               <span>Find Jobs</span>
//             </NavLink>
//           </li>

//           <li>
//             <NavLink to="/saved-jobs" className="header-nav-link">
//               <Bookmark size={18} />
//               <span>Saved Jobs</span>
//             </NavLink>
//           </li>

//           <li>
//             <NavLink to="/track-jobs" className="header-nav-link">
//               <ClipboardList size={18} />
//               <span>Track Jobs</span>
//             </NavLink>
//           </li>
//         </ul>
//       </nav>
//       <div className="header-authentication-container">
//         <Link to="/register" className="header-auth-link">
//           <UserRound size={18} />
//           <span>Log in / Register</span>
//         </Link>
//       </div>
//     </header>
//   );
// }

// export default Header;

// import { NavLink, Link } from "react-router-dom";
// import jobnestLogo from "../assets/images/jobnest-header-desktop.png";
// import { Search, Bookmark, ClipboardList, UserRound } from "lucide-react";
// import { useAuth } from "../context/AuthContext";
// import "./Header.css";

// function Header() {
//   const { user, loading } = useAuth();

//   return (
//     <header id="jobnest-header">
//       <div id="header-logo-container">
//         <Link to="/" className="header-logo-link">
//           <img
//             src={jobnestLogo}
//             alt="JobNest logo"
//             className="header-logo-img"
//           />
//         </Link>
//       </div>

//       <nav id="header-navbar-container" aria-label="Main navigation">
//         <ul id="header-nav-list">
//           <li>
//             <NavLink to="/" end className="header-nav-link">
//               <Search size={18} />
//               <span>Find Jobs</span>
//             </NavLink>
//           </li>

//           <li>
//             <NavLink to="/saved-jobs" className="header-nav-link">
//               <Bookmark size={18} />
//               <span>Saved Jobs</span>
//             </NavLink>
//           </li>

//           <li>
//             <NavLink to="/track-jobs" className="header-nav-link">
//               <ClipboardList size={18} />
//               <span>Track Jobs</span>
//             </NavLink>
//           </li>
//         </ul>
//       </nav>

//       <div className="header-authentication-container">
//         {loading ? null : user ? (
//           <div className="header-profile-card">
//             <div className="header-profile-icon">
//               <UserRound size={20} />
//             </div>

//             <div className="header-profile-info">
//               <span className="header-profile-name">
//                 {user.displayName || "User"}
//               </span>
//               <span className="header-profile-status">Signed in</span>
//             </div>
//           </div>
//         ) : (
//           <Link to="/register" className="header-auth-link">
//             <UserRound size={18} />
//             <span>Log in / Register</span>
//           </Link>
//         )}
//       </div>
//     </header>
//   );
// }

// export default Header;

import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import jobnestLogo from "../assets/images/jobnest-header-desktop.png";
import {
  Search,
  Bookmark,
  ClipboardList,
  UserRound,
  ChevronDown,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";
import "./Header.css";

function Header() {
  const { user, loading } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      setIsDropdownOpen(false);
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };

  return (
    <header id="jobnest-header">
      <div id="header-logo-container">
        <Link to="/" className="header-logo-link">
          <img
            src={jobnestLogo}
            alt="JobNest logo"
            className="header-logo-img"
          />
        </Link>
      </div>

      <nav id="header-navbar-container" aria-label="Main navigation">
        <ul id="header-nav-list">
          <li>
            <NavLink to="/" end className="header-nav-link">
              <Search size={18} />
              <span>Find Jobs</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/saved-jobs" className="header-nav-link">
              <Bookmark size={18} />
              <span>Saved Jobs</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/track-jobs" className="header-nav-link">
              <ClipboardList size={18} />
              <span>Track Jobs</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="header-authentication-container">
        {loading ? null : user ? (
          <div className="header-profile-wrapper">
            <button
              type="button"
              className="header-profile-card"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-expanded={isDropdownOpen}
              aria-label="Toggle profile menu"
            >
              <div className="header-profile-icon">
                <UserRound size={20} />
              </div>

              <div className="header-profile-info">
                <span className="header-profile-name">
                  {user.displayName || "User"}
                </span>
                <span className="header-profile-status">Signed in</span>
              </div>

              <ChevronDown
                size={16}
                className={`header-profile-chevron ${
                  isDropdownOpen ? "open" : ""
                }`}
              />
            </button>

            {isDropdownOpen && (
              <div className="header-profile-dropdown">
                <button
                  type="button"
                  className="header-logout-button"
                  onClick={handleLogout}
                >
                  <LogOut size={17} />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/register" className="header-auth-link">
            <UserRound size={18} />
            <span>Log in / Register</span>
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
