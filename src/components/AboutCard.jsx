import React from "react";

const AboutCard = ({ title, body, icon }) => {
  return (
    <div className="w-full h-full bg-[#F4F4F4] rounded-3xl p-6 md:p-8 flex flex-col justify-start items-start hover:shadow-lg transition-shadow duration-300">
      
      {/* Header: Title and Icon */}
      <div className="w-full flex justify-between items-start gap-4 mb-6">
        <h1 className="font-bold text-2xl md:text-3xl text-[#1E1E1E] leading-tight mt-2">
          {title}
        </h1>
        
        {/* Icon Container - shrink-0 prevents squashing */}
        <div className="shrink-0 bg-[#B8FF65] p-3 md:p-4 rounded-full text-[#1E1E1E] text-2xl md:text-3xl flex items-center justify-center">
          {icon}
        </div>
      </div>

      {/* Body Text */}
      <p className="text-[#1E1E1E] text-sm md:text-base leading-relaxed opacity-90">
        {body}
      </p>
    </div>
  );
};

export default AboutCard;