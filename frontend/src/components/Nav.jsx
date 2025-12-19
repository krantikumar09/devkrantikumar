import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Github, Instagram, Linkedin, Menu, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PrimaryButton } from "@/components/PrimaryButton";
import { motion, AnimatePresence } from "framer-motion";

const Nav = ({ isScrolled }) => {
  const { isMenuOpen, setIsMenuOpen } = useApp();

  const navItems = [
    { title: "Home", url: "/" },
    { title: "About Me", url: "/about" },
    { title: "Projects", url: "/projects" },
  ];

  // Variants for the mobile menu container
  const menuVariants = {
    closed: {
      x: "100%",
      transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
    },
    open: {
      x: 0,
      transition: {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1],
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  // Variants for individual links
  const linkVariants = {
    closed: { x: 50, opacity: 0 },
    open: { x: 0, opacity: 1 },
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex lg:space-x-10 items-center">
        {navItems.map((item, index) => (
          <Link
            key={index}
            to={item.url}
            className={`body-16 transition-colors ${
              isScrolled ? "text-neutral-900" : "text-neutral-50"
            } hover:text-primary-500`}
          >
            {item.title}
          </Link>
        ))}
        <PrimaryButton label="Get In Touch" to="/contact" />
      </nav>

      {/* Mobile Toggle Button */}
      <div className="flex lg:hidden z-[110]">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="size-6 text-neutral-900" />
          ) : (
            <Menu
              className={`size-6 ${
                isScrolled ? "text-neutral-900" : "text-neutral-50"
              }`}
            />
          )}
        </Button>
      </div>

      {/* Mobile Sidebar Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed top-0 right-0 w-full h-screen bg-white z-[105] flex flex-col justify-between p-10 pt-32"
          >
            {/* Mobile nav links */}
            <div className="flex flex-col space-y-8">
              {navItems.map((item, index) => (
                <motion.div key={index} variants={linkVariants}>
                  <Link
                    to={item.url}
                    onClick={() => setIsMenuOpen(false)}
                    className="body-30-bold text-neutral-900 hover:text-primary-500 transition-colors"
                  >
                    {item.title}
                  </Link>
                </motion.div>
              ))}
              <motion.div variants={linkVariants} className="pt-4">
                <PrimaryButton
                  label="Get In Touch"
                  to="/contact"
                  className="w-full justify-center"
                />
              </motion.div>
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <motion.a variants={linkVariants} href="https://github.com/krantikumar09" target="_blank">
                <Button
                  variant="outline"
                  className="rounded-xl border-neutral-100 text-neutral-900"
                >
                  <Github size={16} />
                </Button>
              </motion.a>
              <motion.a variants={linkVariants}
                href="https://www.linkedin.com/in/krantikumar-mathapati-89b758244/"
                target="_blank"
              >
                <Button
                  variant="outline"
                  className="rounded-xl border-neutral-100 text-neutral-900"
                >
                  <Linkedin size={16} />
                </Button>
              </motion.a>
              <motion.a variants={linkVariants}
                href="https://www.instagram.com/mikrantikumar/"
                target="_blank"
              >
                <Button
                  variant="outline"
                  className="rounded-xl border-neutral-100 text-neutral-900"
                >
                  <Instagram size={16} />
                </Button>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
