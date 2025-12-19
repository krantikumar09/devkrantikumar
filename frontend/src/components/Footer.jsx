import React from "react";
import Logo from "@/components/Logo";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeIn } from "@/lib/animations";

const Footer = () => {
  return (
    <motion.footer
      variants={fadeIn}
      initial="initial"
      whileInView="animate"
      viewport={{ once: false }}
      className="relative pt-[140px] pb-[100px] lg:pb-[160px] bg-neutral-900 overflow-hidden"
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
          {/* logo */}
          <div className="md:col-span-2">
            <Logo />
            <p className="body-20-bold text-neutral-50 my-5">
              Building interfaces that feel fast, clear, and reliable.
            </p>
            <p className="body-14 text-neutral-600 mb-5">
              I'm a frontend developer focused on building clean, intuitive
              interfaces that solve real-world problems.
            </p>
            <p className="body-14 text-neutral-600">
              &copy; 2025 copyright | Created with ❤️ & 🎧
            </p>
          </div>

          <div className="justify-self-start lg:justify-self-center">
            <p className="body-16-bold text-primary-500 mb-5">Menu</p>

            <ul>
              <li className="body-16 text-neutral-50 hover:text-primary-400 transition-colors duration-100 mb-4 cursor-pointer">
                <Link to="/">Home</Link>
              </li>
              <li className="body-16 text-neutral-50 hover:text-primary-400 transition-colors duration-100 mb-4 cursor-pointer">
                <Link to="/about">About</Link>
              </li>
              <li className="body-16 text-neutral-50 hover:text-primary-400 transition-colors duration-100 mb-4 cursor-pointer">
                <Link to="/projects">Projects</Link>
              </li>
              <li className="body-16 text-neutral-50 hover:text-primary-400 transition-colors duration-100 mb-4 cursor-pointer">
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="justify-self-start lg:justify-self-center">
            <p className="body-16-bold text-primary-500 mb-5">Social</p>

            <ul>
              <li className="body-16 text-neutral-50 hover:text-primary-400 transition-colors duration-100 mb-4 cursor-pointer">
                <Link
                  to="https://www.linkedin.com/in/krantikumar-mathapati-89b758244/"
                  target="_blank"
                >
                  LinkedIn
                </Link>
              </li>
              <li className="body-16 text-neutral-50 hover:text-primary-400 transition-colors duration-100 mb-4 cursor-pointer">
                <Link to="https://github.com/krantikumar09" target="_blank">
                  GitHub
                </Link>
              </li>
              <li className="body-16 text-neutral-50 hover:text-primary-400 transition-colors duration-100 mb-4 cursor-pointer">
                <Link
                  to="https://www.instagram.com/mikrantikumar/"
                  target="_blank"
                >
                  Instagram
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p className="absolute -bottom-2.5 lg:-bottom-14 left-1/2 -translate-x-1/2 w-full font-bold text-[10vw] text-center text-neutral-800">
        dev. Krantikumar
      </p>
    </motion.footer>
  );
};

export default Footer;
