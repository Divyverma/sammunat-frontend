import ServiceCard from "../components/ServiceCard";
import { IoIosColorPalette } from "react-icons/io";
import { MdDeveloperMode } from "react-icons/md";
import { FaRobot } from "react-icons/fa";
import { MdOutlineVideoSettings } from "react-icons/md";
import { TbWriting } from "react-icons/tb";
import { CiCreditCard2 } from "react-icons/ci";

const Services = () => {
  return (
    <section id="service" className="bg-[#F4F4F4] w-full min-h-[80vh] px-4 md:px-12 py-10 md:py-20 flex flex-col items-center">
      
      {/* Heading */}
      <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1E1E] mb-12 leading-tight max-w-5xl">
        Our Mission Is To Make Your Business Better Through Technology
      </h1>

      {/* Grid Container */}
      {/* grid-cols-1 (mobile) -> grid-cols-2 (tablet) -> grid-cols-3 (laptop) */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 place-items-center">
        
        <ServiceCard
          bgColor="bg-[#1E1E1E]"
          textColor="text-[#FFFFFF]"
          iconBg="bg-[#B8FF65]"
          iconColor="text-[#1E1E1E]"          
          icon={<MdDeveloperMode />}
          title="Website Development"
          body="This is body of the card and this is big"
        />
        <ServiceCard
          bgColor="bg-[#B8FF65]"
          textColor="text-[#1E1E1E]"
          iconBg="bg-[#1E1E1E]"
          iconColor="text-[#B8FF65]"
          icon={<FaRobot />}
          title="AI Content Creation"
          body="This is body of the card and this is big"
        />
        <ServiceCard
          bgColor="bg-[#1E1E1E]"
          textColor="text-[#FFFFFF]"
          iconBg="bg-[#B8FF65]"
          iconColor="text-[#1E1E1E]"
          icon={<MdOutlineVideoSettings />}
          title="Video Editing"
          body="This is body of the card and this is big"
        />
        <ServiceCard
          bgColor="bg-[#FFFFFF]"
          textColor="text-[#1E1E1E]"
          iconBg="bg-[#B8FF65]"
          iconColor="text-[#1E1E1E]"
          icon={<TbWriting />}
          title="Content Writing"
          body="This is body of the card and this is big"
        />
        <ServiceCard
          bgColor="bg-[#FFFFFF]"
          textColor="text-[#1E1E1E]"
          iconBg="bg-[#1E1E1E]"
          iconColor="text-[#B8FF65]"
          icon={<IoIosColorPalette />}
          title="Logo Design"
          body="This is body of the card and this is big"
        />
        <ServiceCard
          bgColor="bg-[#FFFFFF]"
          textColor="text-[#1E1E1E]"
          iconBg="bg-[#B8FF65]"
          iconColor="text-[#1E1E1E]"
          icon={<CiCreditCard2 />}
          title="Business Card Design"
          body="This is body of the card and this is big"
        />
      </div>
    </section>
  );
};

export default Services;