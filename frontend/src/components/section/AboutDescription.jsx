import React from "react";
import { Heading } from "@/components/typography/Heading";
import { motion } from "framer-motion";
import { slideIn, staggerContainer } from "@/lib/animations";

const AboutDescription = () => {
  return (
    <motion.section
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.25 }}
      className="section-padding overflow-hidden"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-10">
          {/* Left */}
          <motion.div variants={slideIn("left")} className="space-y-5">
            <p className="body-30-bold text-primary-500">Who I Am</p>
            <Heading level={3} className="text-neutral-900">
              Let’s Build Something Meaningful
            </Heading>
          </motion.div>

          {/* Right */}
          <motion.div variants={slideIn("right")}>
            <p className="body-30-bold text-neutral-900 mb-5">
              Have an idea, a product, or a brand that needs clarity and impact?
              I help turn concepts into thoughtful, user-focused digital
              experiences.
            </p>
            <p className="body-16 text-neutral-500 whitespace-pre-line break-words">
              {`I’m a frontend developer who genuinely enjoys turning ideas into clean, modern, and intuitive digital experiences. I work mostly with React, Next.js, and Tailwind CSS, and I love crafting interfaces that feel fast, thoughtful, and visually sharp. I care about the details—how a layout behaves, how a component scales, and how the whole experience feels for the user.      

              My background in Computer Science and my hands-on work across different projects have shaped the way I build. I’ve taken ownership of full features, debugged complex problems, and worked closely with APIs and backend logic. That mix of design sense, frontend expertise, and backend understanding helps me approach every project with clarity and confidence. 
              
              At the end of the day, my goal is to create interfaces that not only work well but make a real difference. Whether it’s for a client, a team, or an organization, I focus on delivering polished, reliable work that supports the product, improves the experience, and feels genuinely valuable. If you’re looking for someone who brings care, precision, and follow-through, that’s where I do my best work.`}
            </p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutDescription;
