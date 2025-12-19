import React from "react";
import Hero from "@/components/section/Hero";
import { images } from "@/assets/images/images";
import AboutDescription from "@/components/section/AboutDescription";
import Background from "@/components/section/Background";
import ContactCTA from "@/components/section/ContactCTA";

const AboutPage = () => {
  return (
    <main>
      <Hero
        pageHeading="Frontend Developer"
        heading="About"
        subHeading="The person behind the work"
        desc="Building fast, clean, and reliable web experiences."
        bgUrl={images.aboutHeroBg}
      />
      <AboutDescription />
      <ContactCTA />
      <Background />
    </main>
  );
};

export default AboutPage;
