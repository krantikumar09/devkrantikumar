import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getProjectDetails } from "@/services/projectServices";
import { Link, Github } from "lucide-react";
import { Heading } from "@/components/typography/Heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { fadeIn, slideIn, staggerContainer } from "@/lib/animations";

const ProjectDetailDialog = ({ projectId, initialData }) => {
  const { data: project } = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => getProjectDetails(projectId),
    initialData: initialData,
  });

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      data-lenis-prevent
      className="grid grid-cols-1 lg:grid-cols-2 w-full max-h-[90vh] overflow-y-auto"
    >
      {/* Image Section - Slides from Left */}
      <motion.div
        variants={slideIn("left")}
        className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-xl overflow-hidden"
      >
        <img
          src={project.image}
          className="w-full h-full object-cover hover:scale-102 duration-300"
          alt={project.title}
        />
      </motion.div>

      {/* Content Section - Staggered Fade In */}
      <div className="py-8 px-2 lg:p-12 bg-white flex flex-col justify-center">
        <motion.div variants={fadeIn} className="space-y-6">
          <div className="flex items-center gap-3">
            {project.featured && (
              <Badge className="text-primary-500 bg-primary-500/10 border-none px-3 py-1">
                Featured Project
              </Badge>
            )}
          </div>

          <Heading level={3} className="text-neutral-900 leading-tight">
            {project.title}
          </Heading>

          <p className="body-18 text-neutral-500 leading-relaxed">
            {project.description}
          </p>

          <div className="flex gap-2 flex-wrap">
            {project.tags?.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="bg-neutral-100 text-neutral-600"
              >
                {tech}
              </Badge>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-6">
            <a href={project.liveLink} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto">
                <Link size={18} /> Live Preview
              </Button>
            </a>

            <a href={project.githubRepo} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto">
                <Github size={18} /> GitHub Repo
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectDetailDialog;
