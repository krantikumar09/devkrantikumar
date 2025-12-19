import React from "react";
import { Heading } from "@/components/typography/heading";
import ProjectCard from "@/components/ProjectCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useFeaturedProjects } from "@/hooks/useProjects";
import ProjectLoadingSkeleton from "@/components/ProjectLoadingSkeleton";
import { motion } from "framer-motion";
import { staggerContainer, slideIn } from "@/lib/animations";

const FeaturedProjects = () => {
  const { data: featuredProjects = [], isLoading } = useFeaturedProjects();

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
          {/* Left */}
          <motion.div variants={slideIn("left")}>
            <p className="body-30-bold text-primary-500 mb-5">
              Selected Project
            </p>
            <Heading level={3} className="text-neutral-900 capitalize">
              Ideas Brought to Life Through Code
            </Heading>
          </motion.div>
          {/* Right */}
          <motion.div variants={slideIn("right")}>
            <p className="body-30-bold text-neutral-900 mb-5">
              A snapshot of projects that define my design thinking, technical
              execution, and attention to detail.
            </p>
            <PrimaryButton
              label="Explore More"
              to="/projects"
              className="w-full lg:w-auto"
            />
          </motion.div>
        </div>

        {/* Featured Projects */}
        <div className="mt-[100px] grid grid-cols-1 lg:grid-cols-2 items-stretch gap-10">
          {isLoading ? (
            <ProjectLoadingSkeleton />
          ) : (
            <>
              {featuredProjects.map((item, index) => (
                <ProjectCard project={item} index={index} />
              ))}
            </>
          )}
        </div>
      </div>
    </motion.section>
  );
};

export default FeaturedProjects;
