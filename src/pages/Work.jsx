import React from "react";
import WorkCard from "../components/WorkCard";

const Work = () => {
  return (
    <section id="work" className="w-full min-h-[90vh] px-4 md:px-12 py-10 md:py-20 flex flex-col items-center">
      
      {/* Heading */}
      <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1E1E] leading-tight mb-4">
        <span className="bg-[#B8FF65] px-2">Our</span> Recent Work
      </h1>
      
      <p className="text-[#1E1E1E] mb-10 text-center text-base sm:text-lg max-w-2xl">
        Explore some of our successfully implemented systems across various
        industries worldwide.
      </p>

      {/* Stats Section */}
      {/* Changed to Grid: 2 columns on mobile (2x2), 4 columns on desktop (1x4) */}
      <div className="bg-[#B8FF65] w-full max-w-6xl rounded-3xl py-8 md:py-12 px-4 mb-12 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 place-items-center shadow-sm">
        
        <div className="flex flex-col items-center text-center">
          <h1 className="font-bold text-3xl md:text-5xl text-[#1E1E1E] mb-2">300+</h1>
          <p className="text-sm md:text-xl font-medium">Completed Projects</p>
        </div>
        
        <div className="flex flex-col items-center text-center">
          <h1 className="font-bold text-3xl md:text-5xl text-[#1E1E1E] mb-2">900+</h1>
          <p className="text-sm md:text-xl font-medium">Happy Customers</p>
        </div>
        
        <div className="flex flex-col items-center text-center">
          <h1 className="font-bold text-3xl md:text-5xl text-[#1E1E1E] mb-2">100+</h1>
          <p className="text-sm md:text-xl font-medium">Expert Employee</p>
        </div>
        
        <div className="flex flex-col items-center text-center">
          <h1 className="font-bold text-3xl md:text-5xl text-[#1E1E1E] mb-2">4+</h1>
          <p className="text-sm md:text-xl font-medium">Average Rating</p>
        </div>
        
      </div>

      {/* Projects Grid */}
      {/* Mobile: 1 col | Tablet: 2 cols | Desktop: 3 cols */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 place-items-center">
        <WorkCard
          title="Project 1"
          description="This is our first project, we build this"
        />
        <WorkCard
          title="Project 2"
          description="This is our first project, we build this"
        />
        <WorkCard
          title="Project 3"
          description="This is our first project, we build this"
        />
        <WorkCard
          title="Project 4"
          description="This is our first project, we build this"
        />
        <WorkCard
          title="Project 5"
          description="This is our first project, we build this"
        />
        <WorkCard
          title="Project 6"
          description="This is our first project, we build this"
        />
      </div>
    </section>
  );
};

export default Work;