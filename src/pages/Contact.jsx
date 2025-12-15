import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="bg-[#F4F4F4] w-full min-h-[80vh] px-4 md:px-12 py-12 md:py-20 flex flex-col items-center">
      
      {/* Heading */}
      <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1E1E] mb-8 md:mb-12 leading-tight">
        Get in <span className="bg-[#B8FF65] px-2 rounded-lg">Touch</span>
      </h1>

      {/* Main Container */}
      {/* Mobile: Flex Column (Stack) | Desktop: Flex Row (Side-by-side) */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-stretch gap-8 md:gap-12">
        
        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-start">
          <p className="text-[#1E1E1E] text-base md:text-lg mb-6 font-medium">
            Fill out the form below, and we'll get back to you as soon as
            possible.
          </p>
          
          <form className="w-full flex flex-col gap-4">
            <input
              type="text"
              placeholder="Enter Your Name"
              className="bg-white px-5 py-4 w-full rounded-2xl outline-none border border-transparent focus:border-[#B8FF65] focus:ring-2 focus:ring-[#B8FF65]/50 transition-all"
            />
            <input
              type="email"
              placeholder="Enter Your Email"
              className="bg-white px-5 py-4 w-full rounded-2xl outline-none border border-transparent focus:border-[#B8FF65] focus:ring-2 focus:ring-[#B8FF65]/50 transition-all"
            />
            <textarea
              rows="5"
              placeholder="Enter Your Message"
              className="bg-white px-5 py-4 w-full rounded-2xl outline-none border border-transparent focus:border-[#B8FF65] focus:ring-2 focus:ring-[#B8FF65]/50 transition-all resize-none"
            />
            
            <button className="bg-[#1E1E1E] text-white font-bold py-4 rounded-2xl hover:bg-[#B8FF65] hover:text-[#1E1E1E] transition-colors duration-300 shadow-lg mt-2">
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side: Image */}
        {/* Mobile: Fixed height to show image | Desktop: Auto height to match form */}
        <div className="w-full md:w-1/2 h-64 md:h-auto rounded-3xl overflow-hidden shadow-lg">
          <img
            src="https://i.pinimg.com/736x/11/8d/30/118d30774d136fa794a0484eb545826f.jpg"
            alt="Contact Us"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;