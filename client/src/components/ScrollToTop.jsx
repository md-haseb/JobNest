import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

function ScrollToTop() {
  const { key } = useLocation();
  const navigationType = useNavigationType();

  const previousKey = useRef(null);

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";

    const isInitialLoad = previousKey.current === null;

    if (isInitialLoad) {
      // Initial load or page refresh
      window.scrollTo(0, 0);
    } else if (navigationType === "POP") {
      // Restore previous scroll position
      const savedPosition = sessionStorage.getItem(`jobnest-scroll-${key}`);

      window.scrollTo(0, savedPosition ? Number(savedPosition) : 0);
    } else {
      // Normal navigation
      window.scrollTo(0, 0);
    }

    previousKey.current = key;

    // Save current scroll position
    const saveScrollPosition = () => {
      sessionStorage.setItem(`jobnest-scroll-${key}`, String(window.scrollY));
    };

    window.addEventListener("scroll", saveScrollPosition, {
      passive: true,
    });

    return () => {
      saveScrollPosition();
      window.removeEventListener("scroll", saveScrollPosition);
    };
  }, [key, navigationType]);

  return null;
}

export default ScrollToTop;

// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";

// function ScrollToTop() {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [pathname]);

//   return null;
// }

// export default ScrollToTop;
