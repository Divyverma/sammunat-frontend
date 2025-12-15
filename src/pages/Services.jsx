import ServiceCard from "../components/ServiceCard";
import { IoIosColorPalette } from "react-icons/io";
import { MdDeveloperMode } from "react-icons/md";
import { FaRobot } from "react-icons/fa";
import { MdOutlineVideoSettings } from "react-icons/md";
import { TbWriting } from "react-icons/tb";
import { CiCreditCard2 } from "react-icons/ci";

const Services = () => {
  return (
    <section id="service" className="bg-[#F4F4F4] w-full min-h-[80vh] px-12 py-10 flex flex-col items-center">
      <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1E1E] mb-8 leading-tight">
        Our Mission Is To Make Your Business Better Through Technology
      </h1>
      <div className=" w-full grid grid-cols-3 place-items-center gap-y-3">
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
          title="Business Card Desgin"
          body="This is body of the card and this is big"
        />
      </div>
    </section>
  );
};

export default Services;
