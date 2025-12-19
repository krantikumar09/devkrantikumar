import React from "react";
import { ReactLenis } from "@studio-freight/react-lenis";

const SmoothScroll = ({ children }) => {
  // Lenis options for a professional feel
  const lenisOptions = {
    lerp: 0.1, // Intensity of the smoothing (0 to 1)
    duration: 1.5, // Speed of the scroll
    smoothWheel: true, // Enable for mouse wheel
    wheelMultiplier: 1, // Sensitivity
    touchMultiplier: 2, // Sensitivity for touch devices
    infinite: false, // Set to true only for infinite loop sites
  };

  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;
