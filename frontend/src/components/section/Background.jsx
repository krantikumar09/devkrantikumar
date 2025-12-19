import React from "react";
import { Heading } from "@/components/typography/heading";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  fadeIn,
  revealCards,
  slideIn,
  staggerContainer,
} from "../../lib/animations";

const Background = () => {
  const experienceData = [
    {
      position: "Software Engineer Trainee",
      type: "Internship",
      description: "",
      startDate: "02/2025",
      endDate: "04/2025",
    },
  ];

  const educationData = [
    {
      education: "Master of Computer Application",
      collegeName: "Dr. D. Y. Patil School of Science and Technology, Tathwade",
      description: "",
      startDate: "2023",
      endDate: "2025",
    },
    {
      education: "Bachelor of Vocation (Computer Technology)",
      collegeName: "Rajarshi Shahu Mahavidhyalaya, Latur",
      description: "",
      startDate: "2020",
      endDate: "2023",
    },
  ];

  return (
    <motion.section
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.25 }}
      className="section-padding overflow-hidden"
    >
      <div className="container">
        {/* Heading container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-end gap-10">
          <motion.div variants={slideIn("left")}>
            <p className="body-30-bold text-primary-500 mb-5">Background</p>
            <Heading level={3} className="text-neutral-900 capitalize">
              Experience & Education
            </Heading>
          </motion.div>
          <motion.div variants={slideIn("right")}>
            <p className="body-30-bold text-neutral-900">
              A snapshot of my learning journey, hands-on projects, and academic
              foundation.
            </p>
          </motion.div>
        </div>

        <div className="mt-[100px] grid grid-cols-1 lg:grid-cols-2 items-start gap-10">
          {/* Experience */}
          <div className="space-y-4">
            <motion.p
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="body-30-bold text-neutral-900 mb-5"
            >
              Experience
            </motion.p>
            {experienceData.map((item, index) => (
              <motion.div
                variants={revealCards}
                initial="initial"
                whileInView="animate"
                transition={{ delay: 0.3 * index }}
                viewport={{ once: true, amount: 0.25 }}
                key={index}
                className="p-6 lg:p-8 bg-white border border-neutral-300 rounded-[18px] lg:rounded-[24px] hover:-translate-y-1 hover:shadow-sm transition-all duration-200"
              >
                <div>
                  <div className="flex items-start sm:items-center justify-between flex-col-reverse sm:flex-row gap-5 mb-5">
                    <p className="body-20-bold text-primary-500">{item.type}</p>
                    <Badge>
                      {item.startDate} - {item.endDate}
                    </Badge>
                  </div>
                  <p className="body-24-bold text-neutral-900 mb-5">
                    {item.position}
                  </p>
                  <p className="body-14 text-neutral-500">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Educatioin */}
          <div className="space-y-4">
            <motion.p
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="body-24-bold text-neutral-900 mb-5"
            >
              Education
            </motion.p>
            {educationData.map((item, index) => (
              <motion.div
                variants={revealCards}
                initial="initial"
                whileInView="animate"
                transition={{ delay: 0.3 * index }}
                viewport={{ once: true, amount: 0.25 }}
                key={index}
                className="p-6 lg:p-8 bg-white border border-neutral-300 rounded-[18px] lg:rounded-[24px] hover:-translate-y-1 hover:shadow-sm transition-all duration-200"
              >
                <div>
                  <div className="flex items-start sm:items-center justify-between flex-col-reverse sm:flex-row gap-5 mb-5">
                    <p className="body-20-bold text-primary-500">
                      {item.education}
                    </p>
                    <Badge>
                      {item.startDate} - {item.endDate}
                    </Badge>
                  </div>
                  <p className="body-30-bold text-neutral-900 mb-5">
                    {item.collegeName}
                  </p>
                  <p className="body-14 text-neutral-500">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Background;
