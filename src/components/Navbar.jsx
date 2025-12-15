import { useState } from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "Service", to: "service" },
    { name: "Work", to: "work" },
    { name: "About", to: "about" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#FFFFFF]/90 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        <h1 className="text-2xl font-bold cursor-pointer text-black">Sammunat</h1>

        <ul className="hidden md:flex text-xl font-bold gap-8 text-black">
          {navLinks.map((link) => (
            <li key={link.name} className="hover:text-[#B8FF65] cursor-pointer transition-colors duration-200">
              <Link to={link.to} smooth={true} duration={500} offset={-80}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <button className="hidden md:block font-bold px-6 py-2 bg-[#1E1E1E] text-white rounded-lg hover:bg-[#B8FF65] hover:text-[#1E1E1E] transition-all duration-300">
          Get Started
        </button>

        <button
          className="md:hidden text-black focus:outline-none z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      <div
        className={`md:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-100 shadow-lg transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-6 py-4 space-y-4 text-black">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-80}
              onClick={handleLinkClick}
              className="text-lg font-bold hover:text-[#B8FF65] cursor-pointer"
            >
              {link.name}
            </Link>
          ))}
          
          <button 
            className="w-full font-bold px-6 py-3 bg-[#1E1E1E] text-white rounded-lg hover:bg-[#B8FF65] hover:text-[#1E1E1E] transition-all"
            onClick={handleLinkClick}
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;