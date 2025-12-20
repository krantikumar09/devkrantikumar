import React from "react";
// import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Heading } from "@/components/typography/Heading";
import TechCard from "@/components/TechCard";
import { assetsIcon } from "@/assets/images/icons/assetsIcons";
import { motion } from "framer-motion";
import { slideIn, staggerContainer, fadeIn } from "@/lib/animations";

const TechIUse = () => {
  const techData = [
    {
      title: "HTML 5",
      icon: assetsIcon.html5,
    },
    {
      title: "CSS 3",
      icon: assetsIcon.css3,
    },
    {
      title: "JavScript",
      icon: assetsIcon.js,
    },
    {
      title: "React.js",
      icon: assetsIcon.react,
    },
    {
      title: "Mongo DB",
      icon: assetsIcon.mongodb,
    },
    {
      title: "Redux",
      icon: assetsIcon.redux,
    },
    {
      title: "PHP",
      icon: assetsIcon.php,
    },
    {
      title: "Tailwind CSS",
      icon: assetsIcon.tailwindcss,
    },
    {
      title: "Bootstrap",
      icon: assetsIcon.bootstrap,
    },
    {
      title: "Git",
      icon: assetsIcon.git,
    },
    {
      title: "GitHub",
      icon: assetsIcon.github,
    },
  ];

  return (
    <motion.section
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.1 }}
      className="my-[100px] px-5 overflow-hidden"
    >
      <div className="container relative h-auto py-20 rounded-[30px] bg-[url('https://images.unsplash.com/photo-1644088379091-d574269d422f?q=80&w=1393&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center relative after:absolute after:inset-0 after:bg-gray-600 after:w-full after:h-full after:z-10 after:opacity-50 overflow-x-hidden">
        <div className="relative  h-full gird content-center z-20">
          {/* Heading container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-end gap-10 lg:gap-20">
            {/* Left */}
            <motion.div variants={slideIn("left")}>
              <p className="body-30-bold text-primary-500 mb-5">Tech I Use</p>
              <Heading level={3} className="text-neutral-50 capitalize">
                The Tools Behind My Builds
              </Heading>
            </motion.div>
            {/* Right */}
            <motion.div variants={slideIn("right")}>
              <p className="body-30-bold text-neutral-50">
                A focused set of modern technologies I use to build fast,
                scalable, and pixel-perfect web experiences.
              </p>
            </motion.div>
          </div>

          {/* Tech */}
          <motion.div
            variants={fadeIn}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="mt-[100px]"
          >
            <Carousel plugins={[Autoplay({ delay: 2000 })]}>
              <CarouselContent>
                {techData.map((item, index) => (
                  <CarouselItem
                    key={index}
                    className="pl-1 md:basis-1/3 lg:basis-1/4"
                  >
                    <TechCard icon={item.icon} title={item.title} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default TechIUse;
