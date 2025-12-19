// pages
import Hero from "@/components/section/Hero";
import About from "@/components/section/About";
import TechIUse from "@/components/section/TechIUse";
import FeaturedProjects from "@/components/section/FeaturedProjects";
import ContactCTA from "@/components/section/ContactCTA";

import { images } from "@/assets/images/images";

const HomePage = () => {
  return (
    <main>
      <Hero
        pageHeading="Hey, I'm Krantikumar"
        heading="FRONTEND DEVELOPER"
        subHeading="Building seamless interfaces that drive real value."
        desc="From  design to actual world, I build brands that connect and convert."
        bgUrl={images.homeHeroBg}
      />

      <About />
      <TechIUse />
      <FeaturedProjects />
      <ContactCTA />
    </main>
  );
};

export default HomePage;
