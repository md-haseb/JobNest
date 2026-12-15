// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import "./index.css";
// import App from "./App.jsx";

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </StrictMode>,
// );

// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import ScrollToTop from "./components/ScrollToTop.jsx";

// import "./index.css";
// import App from "./App.jsx";
// import { SavedJobsProvider } from "./context/SavedJobsContext.jsx";
// import { TrackedJobsProvider } from "./context/TrackedJobsContext.jsx";

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <BrowserRouter>
//       <ScrollToTop />
//       <SavedJobsProvider>
//         <TrackedJobsProvider>
//           <App />
//         </TrackedJobsProvider>
//       </SavedJobsProvider>
//     </BrowserRouter>
//   </StrictMode>,
// );

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";

import "./index.css";
import App from "./App.jsx";
import { SavedJobsProvider } from "./context/SavedJobsContext.jsx";
import { TrackedJobsProvider } from "./context/TrackedJobsContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <SavedJobsProvider>
          <TrackedJobsProvider>
            <App />
          </TrackedJobsProvider>
        </SavedJobsProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
