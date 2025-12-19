import React from "react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "@studio-freight/react-lenis";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    // If you are using Lenis, tell Lenis to scroll to top instantly
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      // Fallback for native scroll
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);

  return null;
};

export default ScrollToTop;
