import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@studio-freight/react-lenis";

gsap.registerPlugin(ScrollTrigger);

// This hook ensures GSAP and Lenis stay in sync
export const useScrollSync = () => {
  useLenis((lenis) => {
    ScrollTrigger.update();
  });
};

// 1. Header: Soft drop with a slightly longer duration
export const revealHeader = {
  initial: { y: -60, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] },
  },
};

// 2. Generic Fade In: Used for paragraphs and smaller text
export const fadeIn = {
  initial: { opacity: 0, y: 50 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.33, 1, 0.68, 1] },
  },
};

// 3. Card Reveal: Slower, more elegant entry
export const revealCards = {
  initial: { opacity: 0, y: 50 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  },
};

// 4. Stagger Container: Faster stagger for a "wave" effect
export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1, // Increased slightly for better visual separation
      delayChildren: 0.1,
    },
  },
};

// 5. Text Masking: This is the "agency" look
// Wrap text in a div with overflow-hidden
export const revealText = {
  initial: { y: "120%" }, // Start slightly lower
  animate: {
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
};

// 6. Smooth Slide In
export const slideIn = (direction) => ({
  initial: { x: direction === "left" ? "-50%" : "50%", opacity: 0 }, // -50% is smoother than -100%
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 1, ease: [0.25, 1, 0.5, 1] },
  },
});
