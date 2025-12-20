import React from "react";
import { Heading } from "@/components/typography/Heading";
import { PrimaryButton } from "@/components/PrimaryButton";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/animations";

const ContactCTA = () => {
  return (
    <motion.section
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.1 }}
      className="my-[100px] px-5 overflow-hidden"
    >
      <div className="container h-[95vh] py-24 rounded-[30px] bg-[url('https://images.pexels.com/photos/9783367/pexels-photo-9783367.jpeg')] bg-center bg-no-repeat bg-cover overflow-hidden">
        <motion.div
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="body-30-bold text-primary-500 mb-5">Start a Project</p>
          <Heading level={3} className="text-neutral-50 mb-5">
            Let’s Build Something Meaningful
          </Heading>
          <p className="body-16 text-neutral-200 mb-5">
            Have an idea, a product, or a brand that needs clarity and impact? I
            help turn concepts into thoughtful, user-focused digital
            experiences.
          </p>
          <PrimaryButton
            label="Get in Touch"
            to="/contact"
            buttonBg="bg-[#f5f5f5]"
            textColor="black"
            textHoverColor="white"
            iconBg="bg-primary-500"
            iconColor="text-white"
            className="md:w-full lg:w-auto"
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ContactCTA;
