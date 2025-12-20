import React from "react";
import Hero from "@/components/section/Hero";
import AllProjects from "@/components/AllProjects";
import { images } from "@/assets/images/images";

const ProjectPage = () => {
  return (
    <main>
      <Hero
        pageHeading="Selected Work"
        heading="Projects"
        subHeading="Real products, real impact"
        desc="Projects where I turn ideas into reliable, user-friendly web interfaces."
        bgUrl={images.projectHeroBg}
      />
      <AllProjects />
    </main>
  );
};

export default ProjectPage;
