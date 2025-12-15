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
    <section id="about" className=" w-full min-h-[100vh] px-12 py-8 flex flex-col items-center">
      <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1E1E] mb-8 leading-tight">
        Why Choose <span className="bg-[#B8FF65]">Us?</span>
      </h1>
      <div className="w-full h-[40vh] flex justify-between items-center">
        <AboutCard
          icon={<TbUserQuestion />}
          title="Who We Are"
          body="We are a technology-driven company focused on delivering reliable and innovative digital solutions. Our team works closely with businesses to understand their challenges and transform ideas into scalable, high-quality products. With a strong foundation in modern technologies, we help organizations grow, adapt, and succeed in a rapidly evolving digital world."
        />
        <AboutCard
          icon={<PiQuestionMarkBold />}
          title="What we do"
          body="We provide end-to-end technology services including web and mobile development, cloud solutions, cybersecurity, and digital transformation. Our approach combines technical expertise, strategic thinking, and continuous innovation to deliver solutions that are secure, efficient, and future-ready."
        />
        <AboutCard
          icon={<MdTrackChanges />}
          title="Our Commitment"
          body="We focus on delivering value through clear communication, modern technologies, and a results-driven approach. Our commitment to quality, security, and long-term partnerships sets us apart."
        />
      </div>


      <div className=" w-full min-h-[40vh] gap-1 flex justify-between items-center">
        <LowerAboutCard
          icon={<IoCall />}
          title="24/7 Support"
          body="We’re always available to assist you with any queries or technical issues, ensuring seamless service and uninterrupted support."
        />
        <LowerAboutCard
          icon={<MdSecurity />}
          title="Secure Payments"
          body="We prioritize your security with encrypted transactions, ensuring safe and hassle-free payments every time and evry time."
        />
        <LowerAboutCard
          icon={<GiProgression />}
          title="Porgess Reports"
          body="We keep you informed with regular updates, ensuring transparency at every stage. Stay updated on developments and revisions."
        />
        <LowerAboutCard
          icon={<MdPsychology />}
          title="Innovation Hub"
          body="We stay updated with the latest trends and technologies, ensuring cutting-edge solutions for your success."
        />
      </div>
    </section>
  );
};

export default About;
