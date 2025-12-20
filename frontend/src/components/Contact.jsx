import React from "react";
import { Heading } from "@/components/typography/Heading";
import ContactForm from "@/components/ContactForm";
import { Github, Instagram, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import { slideIn, staggerContainer } from "@/lib/animations";

const Contact = () => {
  return (
    <motion.section
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.25 }}
      className="section-padding overflow-hidden"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[100px]">
          <motion.div variants={slideIn("left")} className="space-y-5">
            <p className="body-30-bold text-primary-500">Contact Me</p>
            <Heading level={3} className="text-neutral-900 capitalize">
              Let's create something meaningful
            </Heading>
            <p className="body-30-bold text-neutral-900 mb-5">
              Whether you're starting from scratch or need a brand refresh, I'm
              here to help bring your vision to life.
            </p>
            <p className="body-16 text-neutral-500">
              Ready to talk? Fill out the form or drop me a message—let’s see
              how we can work together.
            </p>

            {/* social */}
            <div className="flex items-center gap-[10px] mt-5">
              <a
                href="https://github.com/krantikumar09"
                className="w-[70px] h-[70px] rounded-full grid place-content-center bg-white hover:bg-primary-500 border border-neutral-100 transition-colors duration-300 cursor-pointer group"
              >
                <Github className="group-hover:text-white group-hover:duration-200" />
              </a>

              <a
                href="https://www.linkedin.com/in/krantikumar-mathapati-89b758244/"
                className="w-[70px] h-[70px] rounded-full grid place-content-center bg-white hover:bg-primary-500 border border-neutral-100 transition-colors duration-300 cursor-pointer group"
              >
                <Linkedin className="group-hover:text-white group-hover:duration-200" />
              </a>

              <a
                href="https://www.instagram.com/mikrantikumar/"
                className="w-[70px] h-[70px] rounded-full grid place-content-center bg-white hover:bg-primary-500 border border-neutral-100 transition-colors duration-300 cursor-pointer group"
              >
                <Instagram className="group-hover:text-white group-hover:duration-200" />
              </a>
            </div>
          </motion.div>

          <motion.div variants={slideIn("right")}>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
