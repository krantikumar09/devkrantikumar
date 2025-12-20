import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProjectDetails } from "../services/projectServices";
import { Heading } from "@/components/typography/Heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, Github } from "lucide-react";
import ProjectDetailSkeleton from "@/components/ProjectDetailSkeleton";
import { motion } from "framer-motion";
import { slideIn, staggerContainer } from "@/lib/animations";

const ProjectDetail = () => {
  const { id } = useParams();

  const {
    data: project = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["project", id],
    queryFn: () => getProjectDetails(id),
  });

  if (isLoading) return <ProjectDetailSkeleton />;
  if (error)
    return (
      <div className="container py-10 text-center text-error">
        <p>Error loading project details. Please refresh the page.</p>
      </div>
    );

  return (
    <motion.section
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.1 }}
      className="section-padding overflow-hidden"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div
            variants={slideIn("left")}
            className="aspect-square rounded-[30px] overflow-hidden"
          >
            <img
              className="w-full h-full object-cover hover:scale-102 transition-transform duration-300"
              src={project.image}
              alt={project.title}
              loading="lazy"
            />
          </motion.div>

          <motion.div variants={slideIn("right")}>
            {project.featured === true && (
              <Badge className="text-primary-500 bg-primary-500/10 mb-2">
                Featured
              </Badge>
            )}
            <Heading level={3} className="text-neutral-900 mb-5">
              {project.title}
            </Heading>
            <p className="body-30 text-neutral-500 mb-5">
              {project.description}
            </p>
            <div className="flex gap-2 flex-wrap mb-10">
              {project.tags.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>

            <div className="flex flex-col md:flex-row gap-3">
              <a href={project.liveLink} target="_blank">
                <Button className="w-full md:w-auto">
                  <Link />
                  Live Preview
                </Button>
              </a>

              <a href={project.githubRepo} target="_blank">
                <Button variant="outline" className="w-full md:w-auto">
                  <Github /> GitHub Repo
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default ProjectDetail;
