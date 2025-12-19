import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Logo from "@/components/Logo";
import Nav from "@/components/Nav";
import { useApp } from "@/context/AppContext";
import { revealHeader } from "../../lib/animations";

const Header = () => {
  const { isMenuOpen } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Trigger Glassmorphism after scrolling 50px
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      variants={revealHeader}
      initial="initial"
      animate="animate"
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 py-4 ${
        isScrolled || isMenuOpen 
          ? "bg-white/20 backdrop-blur-2xl py-3" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="container">
        <div className="flex justify-between items-center gap-5">
          <Logo isScrolled={isScrolled || isMenuOpen} />
          <Nav isScrolled={isScrolled} />
        </div>
      </div>
    </motion.header>
  );
};

export default Header;