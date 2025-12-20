import React from "react";
import Hero from "@/components/section/Hero";
import Contact from "@/components/Contact";
import { images } from "@/assets/images/images";

const ContactPage = () => {
  return (
    <main>
      <Hero
        pageHeading="Get in Touch"
        heading="Contact"
        subHeading="Let’s build something great together—start the conversation today."
        bgUrl={images.contactHeroBg}
      />
      <Contact/>
    </main>
  );
};

export default ContactPage;
