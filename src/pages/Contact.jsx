import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="bg-[#F4F4F4] w-full min-h-[600px] px-12 py-10 flex flex-col items-center">
      <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1E1E] mb-8 leading-tight">
        Get in <span className="bg-[#B8FF65]">Touch</span>
      </h1>
      <div className="w-full h-[400px] flex justify-between items-center">
        <div className="bg-[#F4F4F4] p-5 w-[49%] h-full rounded-3xl flex flex-col justify-center items-start">
          <h1 className="text-[#1E1E1E] text-[18px] mb-3">
            Fill out the form below, and we'll get back to you as soon as
            possible.
          </h1>
          <input
            placeholder="Enter Your Name"
            className="bg-[#FFFFFF] my-2 px-2.5 py-3 w-full rounded-xl outline-none"
          />
          <input
            placeholder="Enter Your Email"
            type="Email"
            className="bg-[#FFFFFF] my-2 px-2.5 py-3 w-full rounded-xl outline-none"
          />
          <textarea
            placeholder="Enter Your Name"
            className="bg-[#FFFFFF] my-2 px-2.5 py-3 w-full rounded-xl outline-none"
          />
        </div>
        <div className="w-[49%] h-full rounded-3xl flex justify-start items-center">
          <img
            src="https://i.pinimg.com/736x/11/8d/30/118d30774d136fa794a0484eb545826f.jpg"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
