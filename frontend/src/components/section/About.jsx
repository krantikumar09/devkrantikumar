import React from "react";
import { motion } from "framer-motion";
import { Heading } from "@/components/typography/heading";
import { PrimaryButton } from "@/components/PrimaryButton";
import { images } from "../../assets/images/images";
import {  slideIn, staggerContainer } from "@/lib/animations";

const About = () => {
  return (
    <motion.section
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.1 }}
      className="section-padding overflow-hidden"
    >
      <div className="container">
        <div
          className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10"
        >
          {/* Left */}
          <motion.div variants={slideIn("left")} className="space-y-5">
            <p className="body-30-bold text-primary-500">About Me</p>
            <Heading level={3} className="text-neutral-900">
              Creative. Technical. Consistent.
            </Heading>
            <p className="body-30-bold text-neutral-900 mb-5">
              Blending clarity and creativity to build brands with purpose.
            </p>
            <p className="body-16 text-neutral-500 whitespace-pre-line break-words">
              {`I’m Krantikumar Mathapati, a frontend developer who builds fast, pixel-perfect, and user-friendly interfaces. I work with React.js and Tailwind CSS to create scalable components, clean layouts, and smooth interactions that feel modern and intentional.
              
              With a strong design sense and understanding of backend fundamentals, I handle UI architecture, API integration, debugging, and performance optimization with clarity. I focus on clean code, usability, and delivering reliable, high-quality work that truly adds value.`}
            </p>
            <p className="body-16 text-neutral-500"></p>
            <PrimaryButton
              label="Read More"
              to="/about"
              buttonBg="bg-[#f5f5f5]"
              textColor="black"
              textHoverColor="white"
              iconBg="bg-primary-500"
              iconColor="text-white"
              className="md:w-full lg:w-auto"
            />
          </motion.div>

          {/* Right */}
          <motion.div variants={slideIn("right")} className="overflow-hidden  rounded-[24px] lg:rounded-[30px] ">
            <img
              className="w-full h-full object-cover hover:scale-102 transition-transform duration-300 "
              src={images.aboutImg}
              alt="Krantikumar's image"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
