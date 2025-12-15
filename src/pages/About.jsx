import AboutCard from "../components/AboutCard";
import { TbUserQuestion } from "react-icons/tb";
import { PiQuestionMarkBold } from "react-icons/pi";
import { MdTrackChanges } from "react-icons/md";
import LowerAboutCard from "../components/LowerAboutCard";
import { IoCall } from "react-icons/io5";
import { MdSecurity } from "react-icons/md";
import { GiProgression } from "react-icons/gi";
import { MdPsychology } from "react-icons/md";

const About = () => {
  return (
    <section id="about" className="w-full min-h-screen py-16 px-4 md:px-8 bg-white flex flex-col items-center">
      
      {/* Main Container - Centered with max-width */}
      <div className="w-full max-w-7xl flex flex-col items-center">
        
        {/* --- HEADER --- */}
        <div className="text-center max-w-3xl mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1E1E] mb-6 leading-tight">
            Why Choose <span className="bg-[#B8FF65] px-2 rounded">Us?</span>
          </h1>
          <p className="text-[#1E1E1E] text-lg">
            We combine technical expertise with a commitment to your long-term success.
          </p>
        </div>

        {/* --- PART 1: IDENTITY (3 Cards) --- */}
        {/* Mobile: 1 col | Tablet: 2 cols | Laptop: 3 cols */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          
          <div className="w-full p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow">
            <AboutCard
              icon={<TbUserQuestion className="text-4xl text-[#1E1E1E] mb-4" />}
              title="Who We Are"
              body="We are a technology-driven company focused on delivering reliable and innovative digital solutions. Our team works closely with businesses to understand their challenges."
            />
          </div>

          <div className="w-full p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow">
            <AboutCard
              icon={<PiQuestionMarkBold className="text-4xl text-[#1E1E1E] mb-4" />}
              title="What We Do"
              body="We provide end-to-end technology services including web and mobile development, cloud solutions, cybersecurity, and digital transformation."
            />
          </div>

          {/* On tablet (2 cols), this one spans full width. On desktop (3 cols), it fits in line. */}
          <div className="w-full md:col-span-2 lg:col-span-1 p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow">
            <AboutCard
              icon={<MdTrackChanges className="text-4xl text-[#1E1E1E] mb-4" />}
              title="Our Commitment"
              body="We focus on delivering value through clear communication, modern technologies, and a results-driven approach. Quality is our priority."
            />
          </div>
        </div>

        {/* --- PART 2: FEATURES (4 Cards) --- */}
        <div className="w-full text-left mb-8">
           <h3 className="text-2xl font-bold text-[#1E1E1E]">Our Key Features</h3>
        </div>

        {/* Mobile: 1 col | Tablet: 2 cols | Laptop: 4 cols */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-[#F9F9F9] p-5 rounded-xl">
            <LowerAboutCard
              icon={<IoCall />}
              title="24/7 Support"
              body="Always available to assist with queries."
            />
          </div>

          <div className="bg-[#F9F9F9] p-5 rounded-xl">
            <LowerAboutCard
              icon={<MdSecurity />}
              title="Secure Payments"
              body="Encrypted transactions for peace of mind."
            />
          </div>

          <div className="bg-[#F9F9F9] p-5 rounded-xl">
            <LowerAboutCard
              icon={<GiProgression />}
              title="Progress Reports"
              body="Regular updates ensuring transparency."
            />
          </div>

          <div className="bg-[#F9F9F9] p-5 rounded-xl">
            <LowerAboutCard
              icon={<MdPsychology />}
              title="Innovation Hub"
              body="Latest trends for cutting-edge solutions."
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;