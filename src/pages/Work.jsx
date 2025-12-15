import React from "react";
import WorkCard from "../components/WorkCard";

const Work = () => {
  return (
    <section id="work" className="w-full min-h-[90vh] px-12 py-10 flex flex-col items-center">
      <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1E1E] leading-tight">
        <span className="bg-[#B8FF65]">Our</span> Recent Work
      </h1>
      <p className="text-[#1E1E1E] mb-5">
        Explore some of our successfully implemented systems across various
        industries worldwide.
      </p>
      <div className="bg-[#B8FF65] gap-2 rounded-3xl w-full h-[240px] mb-10 flex justify-center items-center">
        <div className="w-[24%] rounded-xl h-[90%] flex flex-col justify-center items-center">
          <h1 className="font-bold text-5xl text-[#1E1E1E]">300+</h1>
          <p className="text-xl">Completed Projects</p>
        </div>
        <div className=" w-[24%] rounded-xl h-[90%] flex flex-col justify-center items-center">
          <h1 className="font-bold text-5xl text-[#1E1E1E]">900+</h1>
          <p className="text-xl">Happy Customers</p>
        </div>
        <div className=" w-[24%] rounded-xl h-[90%] flex flex-col justify-center items-center">
          <h1 className="font-bold text-5xl text-[#1E1E1E]">100+</h1>
          <p className="text-xl">Expert Employee</p>
        </div>
        <div className=" w-[24%] rounded-xl h-[90%] flex flex-col justify-center items-center">
          <h1 className="font-bold text-5xl text-[#1E1E1E]">4+</h1>
          <p className="text-xl">Average Rating</p>
        </div>
      </div>
      <div className="w-full grid grid-cols-3 place-items-center gap-y-3">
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
