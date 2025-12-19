import React from "react";
import Hero from "@/components/section/Hero";

const PageNotFound = () => {
  return (
    <main>
      <Hero
        pageHeading="Page not found"
        heading="404"
        subHeading="The page you're looking for doesn't exist—or might’ve moved."
        // bgUrl={images.aboutHeroBg}
        showButton={true}
      />
      <div className="py-10"/>
    </main>
  );
};

export default PageNotFound;
