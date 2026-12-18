// import Header from "./components/Header.jsx";
// import Footer from "./components/Footer.jsx";
// import Home from "./pages/HomePage.jsx";
// import SavedJobs from "./pages/SavedJobsPage.jsx";
// import TrackJobs from "./pages/TrackJobsPage.jsx";
// import About from "./pages/AboutPage.jsx";
// import Contact from "./pages/ContactPage.jsx";
// import PrivacyPolicy from "./pages/PrivacyPolicyPage.jsx";
// import TermsNConditions from "./pages/TermsNConditionsPage.jsx";
// import Faq from "./pages/FaqPage.jsx";

// import { Routes, Route } from "react-router-dom";

// function App() {
//   return (
//     <>
//       <Header />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/saved-jobs" element={<SavedJobs />} />
//         <Route path="/track-jobs" element={<TrackJobs />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//         <Route path="/terms-and-conditions" element={<TermsNConditions />} />
//         <Route path="/faq" element={<Faq />} />
//       </Routes>

//       <Footer />
//     </>
//   );
// }

// export default App;

// import Header from "./components/Header.jsx";
// import Footer from "./components/Footer.jsx";
// import Home from "./pages/HomePage.jsx";
// import SavedJobs from "./pages/SavedJobsPage.jsx";
// import TrackJobs from "./pages/TrackJobsPage.jsx";
// import About from "./pages/AboutPage.jsx";
// import Contact from "./pages/ContactPage.jsx";
// import PrivacyPolicy from "./pages/PrivacyPolicyPage.jsx";
// import TermsNConditions from "./pages/TermsNConditionsPage.jsx";
// import Faq from "./pages/FaqPage.jsx";
// import "./App.css";

// import { Routes, Route } from "react-router-dom";

// function App() {
//   return (
//     <div className="app-layout">
//       <Header />

//       <main className="app-main">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/saved-jobs" element={<SavedJobs />} />
//           <Route path="/track-jobs" element={<TrackJobs />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//           <Route path="/terms-and-conditions" element={<TermsNConditions />} />
//           <Route path="/faq" element={<Faq />} />
//         </Routes>
//       </main>

//       <Footer />
//     </div>
//   );
// }

// export default App;

// import Header from "./components/Header.jsx";
// import Footer from "./components/Footer.jsx";

// import Home from "./pages/HomePage.jsx";
// import SavedJobs from "./pages/SavedJobsPage.jsx";
// import TrackJobs from "./pages/TrackJobsPage.jsx";
// import JobDetailsPage from "./pages/JobDetailsPage.jsx";

// import About from "./pages/AboutPage.jsx";
// import Contact from "./pages/ContactPage.jsx";
// import PrivacyPolicy from "./pages/PrivacyPolicyPage.jsx";
// import TermsNConditions from "./pages/TermsNConditionsPage.jsx";
// import Faq from "./pages/FaqPage.jsx";

// import "./App.css";

// import { Routes, Route } from "react-router-dom";

// function App() {
//   return (
//     <div className="app-layout">
//       <Header />

//       <main className="app-main">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/jobs/:jobId" element={<JobDetailsPage />} />
//           <Route path="/saved-jobs" element={<SavedJobs />} />
//           <Route path="/track-jobs" element={<TrackJobs />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//           <Route path="/terms-and-conditions" element={<TermsNConditions />} />
//           <Route path="/faq" element={<Faq />} />
//         </Routes>
//       </main>

//       <Footer />
//     </div>
//   );
// }

// export default App;

import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/HomePage.jsx";
import SavedJobs from "./pages/SavedJobsPage.jsx";
import TrackJobs from "./pages/TrackJobsPage.jsx";
import JobDetailsPage from "./pages/JobDetailsPage.jsx";

import About from "./pages/AboutPage.jsx";
import Contact from "./pages/ContactPage.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicyPage.jsx";
import TermsNConditions from "./pages/TermsNConditionsPage.jsx";
import Faq from "./pages/FaqPage.jsx";

import Register from "./pages/auth/Register.jsx";
import Login from "./pages/auth/Login.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword";
import RequireAuth from "./components/RequireAuth.jsx";

import "./App.css";

function App() {
  const location = useLocation();

  const isAuthPage = ["/register", "/login", "/forgot-password"].includes(
    location.pathname,
  );

  return (
    <div className="app-layout">
      {!isAuthPage && <Header />}

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs/:jobId" element={<JobDetailsPage />} />

          <Route
            path="/saved-jobs"
            element={
              <RequireAuth action="view-saved-jobs">
                <SavedJobs />
              </RequireAuth>
            }
          />

          <Route
            path="/track-jobs"
            element={
              <RequireAuth action="view-tracked-jobs">
                <TrackJobs />
              </RequireAuth>
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsNConditions />} />
          <Route path="/faq" element={<Faq />} />

          {/* Authentication routes */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </main>

      {!isAuthPage && <Footer />}
    </div>
  );
}

export default App;
