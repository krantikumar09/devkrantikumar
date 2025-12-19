import React from "react";


const TechCard = ({ icon = '', title }) => {
  return (
    <div
      className="flex flex-col justify-center items-center p-[30px] glass-effect-custom"
    >
      <div className="glass-bar-custom mb-10"></div>

      <img className="w-24 h-24 mb-5" src={icon} alt={title} loading="lazy" />
      <p className="body-20-bold text-neutral-50">{title}</p>
    </div>
  );
};

export default TechCard;
