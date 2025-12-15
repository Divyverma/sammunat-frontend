import React from 'react';

const LowerAboutCard = ({ title, icon, body }) => {
  return (
    <div className="w-full h-full bg-[#F4F4F4] rounded-3xl p-6 flex flex-col justify-start items-start hover:shadow-md transition-shadow duration-300">
      
      {/* Header Section: Title and Icon */}
      {/* justify-between pushes the title to left and icon to right */}
      <div className="w-full flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg md:text-xl text-[#1E1E1E] leading-tight pr-2">
          {title}
        </h3>
        
        {/* Icon Container */}
        {/* shrink-0 prevents the icon from getting squashed if title is long */}
        <div className="shrink-0 bg-[#B8FF65] p-3 rounded-full text-[#1E1E1E] text-xl flex items-center justify-center">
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

export default LowerAboutCard;