import { FaFacebook, FaTwitter, FaInstagramSquare, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1E1E1E] text-white w-full py-12 px-6 md:px-12">
      {/* Grid Container */}
      {/* Mobile: 1 col | Tablet: 2 cols | Desktop: 4 cols */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
        
        {/* --- Column 1: Brand & Socials --- */}
        <div className="flex flex-col items-start gap-4">
          <h1 className="text-3xl font-bold text-[#B8FF65]">Sammunat</h1>
          <div className="text-[#F4F4F4] opacity-80">
            <p className="text-sm">© 2025 Sammunat.</p>
            <p className="text-sm">All rights reserved.</p>
          </div>
          
          <ul className="flex gap-3 text-[#1E1E1E] mt-4">
            <li className="bg-[#B8FF65] p-2 rounded-md text-lg hover:bg-white transition-colors cursor-pointer">
              <FaFacebook />
            </li>
            <li className="bg-[#B8FF65] p-2 rounded-md text-lg hover:bg-white transition-colors cursor-pointer">
              <FaTwitter />
            </li>
            <li className="bg-[#B8FF65] p-2 rounded-md text-lg hover:bg-white transition-colors cursor-pointer">
              <FaInstagramSquare />
            </li>
            <li className="bg-[#B8FF65] p-2 rounded-md text-lg hover:bg-white transition-colors cursor-pointer">
              <FaYoutube />
            </li>
          </ul>
        </div>

        {/* --- Column 2: Contact Info --- */}
        <div className="flex flex-col items-start gap-4">
          <h1 className="text-2xl md:text-3xl font-bold text-[#B8FF65]">Get in Touch</h1>
          <div className="text-[#F4F4F4] text-sm space-y-2 opacity-80">
            <p className="font-semibold text-white opacity-100">Our Address:</p>
            <p>127 N Higgins Ave Ste 307d</p>
            <p>Missoula, MT 59802 , USA</p>
          </div>

          <div className="text-[#F4F4F4] text-sm space-y-2 mt-2">
            <p className="hover:text-[#B8FF65] cursor-pointer transition-colors">
              Contact@sammunat.com
            </p>
            <p className="hover:text-[#B8FF65] cursor-pointer transition-colors">
              +971 588749689
            </p>
          </div>
        </div>

        {/* --- Column 3: Links --- */}
        <div className="flex flex-col items-start gap-4">
          <h1 className="text-2xl md:text-3xl font-bold text-[#B8FF65]">Learn More</h1>
          <div className="flex flex-col gap-2 text-sm text-[#F4F4F4]">
            <a href="#" className="hover:text-[#B8FF65] transition-colors">About us</a>
            <a href="#" className="hover:text-[#B8FF65] transition-colors">Our Story</a>
            <a href="#" className="hover:text-[#B8FF65] transition-colors">Projects</a>
            <a href="#" className="hover:text-[#B8FF65] transition-colors">Testimonials</a>
            <a href="#" className="hover:text-[#B8FF65] transition-colors">Privacy Policy</a>
          </div>
        </div>

        {/* --- Column 4: Newsletter --- */}
        <div className="flex flex-col items-start gap-4">
          <h1 className="text-2xl md:text-3xl font-bold text-[#B8FF65]">
            Our Newsletter
          </h1>
          <p className="text-sm text-[#F4F4F4] opacity-80">
            Subscribe to our newsletter to get our news & deals delivered to you.
          </p>
          
          {/* Newsletter Input Wrapper */}
          <div className="w-full flex items-center gap-2 mt-2">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 py-3 px-4 rounded-xl bg-[#F4F4F4] text-[#1E1E1E] outline-none focus:ring-2 focus:ring-[#B8FF65]"
            />
            <button className="py-3 px-6 font-bold bg-[#B8FF65] text-[#1E1E1E] rounded-xl hover:bg-white transition-colors">
              Join
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;