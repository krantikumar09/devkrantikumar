import React from "react";
import { Heading } from "@/components/typography/heading";
import { PrimaryButton } from "@/components/PrimaryButton";
import ProjectCard from "@/components/ProjectCard";
import { useAllProjects } from "@/hooks/useProjects";
import ProjectLoadingSkeleton from "@/components/ProjectLoadingSkeleton";
import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/animations";
import { slideIn } from "@/lib/animations";

const AllProjects = () => {
  const { data: allProjects = [], isLoading } = useAllProjects();

  return (
    <motion.section
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.1 }}
      className="section-padding overflow-hidden"
    >
      <div className="container">
        {/* Heading container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-end gap-10 lg:gap-20">
          <motion.div variants={slideIn("left")}>
            <p className="body-30-bold text-primary-500 mb-5">Selected Work</p>
            <Heading level={3} className="text-neutral-90 capitalize">
              Bringing Brands to Life Through Design
            </Heading>
          </motion.div>
          <motion.div variants={slideIn("right")}>
            <p className="body-30-bold text-neutral-90">
              A curated collection of visual identities, packaging, and creative
              systems built for impact.
            </p>

            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 mt-6">
              <p>Let’s Build Something Meaningful Together</p>
              <PrimaryButton
                label="Get in Touch"
                to="/contact"
                className="w-full lg:w-auto"
              />
            </div>
          </motion.div>
        </div>

        {/* All Projects */}

        <div className="mt-[100px] grid grid-cols-1 lg:grid-cols-2 items-stretch gap-10">
          {isLoading ? (
            <ProjectLoadingSkeleton />
          ) : (
            <>
              {allProjects.map((item, index) => (
                <ProjectCard
                  project={item}
                  index={index}
                />
              ))}
            </>
          )}
        </div>
      </div>
    </motion.section>
  );
};

export default AllProjects;
