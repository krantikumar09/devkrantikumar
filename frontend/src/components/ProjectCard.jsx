import React from "react";
import { Heading } from "@/components/typography/Heading";
import { PrimaryButton } from "@/components/PrimaryButton";
import { motion } from "framer-motion";
import { revealCards } from "@/lib/animations";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import ProjectDetailDialog from "@/components/ProjectDetailDialog";

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      variants={revealCards}
      initial="initial"
      whileInView="animate"
      transition={{ delay: 0.2 * index }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        transition: { duration: 0.4, ease: "easeOut" },
      }}
      className="hover:shadow-sm rounded-[30px] transition-shadow duration-300 overflow-hidden group bg-white"
    >
      <img
        className="w-full h-[400px] object-cover rounded-t-[30px] group-hover:scale-105 transition-all duration-300"
        src={project.image}
        alt={project.title}
        loading="lazy"
      />

      <div className="p-5 mt-5">
        <Heading level={5} className="text-neutral-900 mb-5">
          {project.title}
        </Heading>
        <p className="body-16 text-neutral-500 line-clamp-3 mb-5">
          {project.description}
        </p>

        {/* 🟢 Project detail dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <div>
              {" "}
              {/* Wrapper to ensure click events fire correctly */}
              <PrimaryButton
                label="Read More"
                buttonBg="bg-[#f5f5f5]"
                textColor="black"
                textHoverColor="white"
                iconBg="bg-primary-500"
                iconColor="text-white"
                className="md:w-full lg:w-auto"
              />
            </div>
          </DialogTrigger>

          <DialogContent className="max-w-[95vw] md:max-w-4xl lg:max-w-6xl p-0 overflow-hidden rounded-[30px] border-none bg-white">
            <ProjectDetailDialog
              projectId={project._id}
              initialData={project}
            />
          </DialogContent>
        </Dialog>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
