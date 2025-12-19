import React from "react";
import Hero from "@/components/section/Hero";
import ProjectDetail from "@/components/ProjectDetail";
import ContactCTA from "@/components/section/ContactCTA";

const ProjectDetailsPage = () => {
  

  return (
    <main>
      <Hero
        pageHeading="Project Detail"
        heading="Project"
      />

        <ProjectDetail/>
      <ContactCTA />
    </main>
  );
};

export default ProjectDetailsPage;
