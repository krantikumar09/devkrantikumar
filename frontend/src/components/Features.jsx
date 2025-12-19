import { motion } from "framer-motion";
import React from "react";
import { revealCards } from "@/lib/animations";

const Features = ({ features = [], classname }) => {
  return (
    <div
      className={`grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 ${classname}`}
    >
      {features.map((item, index) => (
        <motion.div
          variants={revealCards}
          initial="initial"
          whileInView="animate"
          transition={{ delay: 0.5 * index }}
          viewport={{ once: true }}
          key={index}
          className="space-y-[8px]"
        >
          <p className="body-16-bold text-neutral-50">
            <span className="text-primary-500">#</span> 0{index + 1}
          </p>
          <p className="body-16 text-neutral-50 ">{item}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default Features;
