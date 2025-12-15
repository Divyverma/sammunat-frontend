import React from "react";

const WorkCard = ({title, description}) => {
  return (
    <div className="group relative w-[390px] h-[240px] rounded-3xl overflow-hidden cursor-pointer">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi6vKITxEp2KgyJkezlYqW4iVJhe8WNT0KXw&s)",
        }}
      />

      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <h3 className="text-white text-xl font-bold mb-2">{title}</h3>

        <p className="text-white/80 text-sm mb-4">
          {description}
        </p>

        <button className="self-start px-4 py-2 bg-[#B8FF65] text-black rounded-lg font-bold">
          View Project
        </button>
      </div>
    </div>
  );
};

export default WorkCard;
