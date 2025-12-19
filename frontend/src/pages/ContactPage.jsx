import React from "react";
import Hero from "@/components/section/Hero";
import Contact from "@/components/Contact";

const ContactPage = () => {
  return (
    <main>
      <Hero
        pageHeading="Get in Touch"
        heading="Contact"
        subHeading="Let’s build something great together—start the conversation today."
        bgUrl='https://images.pexels.com/photos/5313361/pexels-photo-5313361.jpeg'
      />
      <Contact/>
    </main>
  );
};

export default ContactPage;
