import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <section className="bg-[#1E1E1E] text-white w-full min-h-[350px] px-12 py-10 flex items-stretch">
      <div className="w-[24%]  flex flex-col justify-evenly items-start">
        <h1 className="text-3xl font-bold mb-6 text-[#B8FF65]">Sammunat</h1>
        <div>
          <p className="text-sm text-[#F4F4F4]">© 2025 Sammunat.</p>
          <p className="text-sm text-[#F4F4F4] mb-10">All rights reserved.</p>
        </div>
        <div>
          <ul className="flex gap-3 text-[#1E1E1E] ">
            <li className="bg-[#B8FF65] p-2 rounded-md text-[17px]">
              <FaFacebook />
            </li>
            <li className="bg-[#B8FF65] p-2 rounded-md text-[17px]">
              <FaTwitter />
            </li>
            <li className="bg-[#B8FF65] p-2 rounded-md text-[17px]">
              <FaInstagramSquare />
            </li>
            <li className="bg-[#B8FF65] p-2 rounded-md text-[17px]">
              <FaYoutube />
            </li>
          </ul>
        </div>
      </div>

      <div className="w-[24%]  flex flex-col justify-evenly items-start">
        <h1 className="text-3xl font-bold mb-6 text-[#B8FF65]">Get in Touch</h1>
        <div>
          <p className="text-sm text-[#F4F4F4]">Out Address-</p>
          <p className="text-sm text-[#F4F4F4]">127 N Higgins Ave Ste 307d</p>
          <p className="text-sm text-[#F4F4F4] mb-5">
            Missoula, MT 59802 , USA
          </p>
        </div>

        <div>
          <p className="text-sm text-[#F4F4F4] hover:text-[#B8FF65] hover:cursor-pointer">
            Contact@sammunat.com
          </p>
          <p className="text-sm text-[#F4F4F4] hover:text-[#B8FF65] hover:cursor-pointer">
            +971 588749689
          </p>
        </div>
      </div>

      <div className="w-[24%]  flex flex-col justify-evenly items-start">
        <h1 className="text-3xl font-bold mb-6 text-[#B8FF65]">Learn More</h1>
        <p className="text-sm text-[#F4F4F4] hover:text-[#B8FF65] hover:cursor-pointer">
          About us
        </p>
        <p className="text-sm text-[#F4F4F4] hover:text-[#B8FF65] hover:cursor-pointer">
          Our Story
        </p>
        <p className="text-sm text-[#F4F4F4] hover:text-[#B8FF65] hover:cursor-pointer">
          Projects
        </p>
        <p className="text-sm text-[#F4F4F4] hover:text-[#B8FF65] hover:cursor-pointer">
          Testomonials
        </p>
        <p className="text-sm text-[#F4F4F4] hover:text-[#B8FF65] hover:cursor-pointer">
          Privacy Policy
        </p>
      </div>
      <div className="w-[24%]  flex flex-col justify-evenly items-start">
        <h1 className="text-3xl font-bold mb-6 text-[#B8FF65]">
          Our Newsletter
        </h1>
        <div>
          <p className="text-sm text-[#F4F4F4]">
            Subscribe to out newsletter to get out news & deals delivered to
            you.
          </p>
        </div>
        <div className="mt-10">
          <input
            placeholder="Email Adress"
            className="py-3 px-5 w-[200px] rounded-xl bg-[#F4F4F4] text-[#1E1E1E] "
          />
          <button className="py-3 px-5 ml-1 font-bold bg-[#B8FF65] text-[#1E1E1E] rounded-xl">
            Join
          </button>
        </div>
      </div>
    </section>
  );
};

export default Footer;
