import { useLocation } from "react-router-dom";
import { Heading } from "@/components/typography/Heading";
import Header from "@/components/section/Header";
import Features from "@/components/Features";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PrimaryButton } from "@/components/PrimaryButton";
import { fadeIn, revealText } from "@/lib/animations";
import { staggerContainer } from "@/lib/animations";

const Hero = ({
  bgUrl = "https://images.pexels.com/photos/5473892/pexels-photo-5473892.jpeg",
  pageHeading,
  heading,
  subHeading,
  desc,
  className = "",
  showButton,
}) => {
  const location = useLocation();

  const targetRef = useRef(null);

  // 1. Initialize scroll tracking for this specific section
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  // 2. Transform scroll progress (0 to 1) into scale (1 to 1.2)
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);

  // 3. Optional: Add a subtle fade-out/darken effect as you scroll
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 1]);

  return (
    <motion.section
      ref={targetRef}
      className={`relative w-full h-auto lg:h-screen pb-6 pt-20 lg:pb-14 rounded-b-[40px] md:rounded-b-[100px] overflow-hidden z-30 ${className}`}
    >
      {/* Zooming background */}
      <motion.div
        style={{
          backgroundImage: `url(${bgUrl})`,
          scale,
          opacity,
        }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat -z-10"
      />

      {/* Overlay (fixed opacity) */}
      <div className="absolute w-full h-full inset-0 bg-gray-900/20 rounded-b-[40px] md:rounded-b-[100px] z-0" />

      {/* Header */}
      <Header />

      {/* Hero section content */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.1 }}
        className="relative h-full grid content-end pb-12 z-20"
      >
        {/* content */}
        <div className="container pt-8 lg:pt-0">
          <motion.div
            variants={fadeIn}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-3 lg:items-end gap-10"
          >
            {/* Left */}
            <div
              style={{ position: "relative" }}
              className="lg:col-span-2 space-y-5"
            >
              <p className="body-30-bold text-primary-500">{pageHeading}</p>
              <Heading level={1} className="text-white">
                {heading}
              </Heading>
            </div>

            {/* Right */}
            <div className="space-y-5">
              <p className="body-30-bold text-neutral-50">{subHeading}</p>
              <p className="body-16 text-neutral-50 opacity-[0.6]">{desc}</p>
              {showButton && (
                <PrimaryButton
                  label="Go to Home"
                  to="/"
                  buttonBg="bg-white"
                  textColor="black"
                  textHoverColor="white"
                  iconBg="bg-primary-500"
                  iconColor="text-white"
                />
              )}
            </div>
          </motion.div>

          {location.pathname === "/" && (
            <Features
              features={[
                "Design & Prototyping",
                "Component Development",
                "State & API Integration",
                "Responsive Deployment",
              ]}
              classname={"mt-10 lg:mt-18"}
            />
          )}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
