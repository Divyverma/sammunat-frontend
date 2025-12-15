import { Link } from "react-scroll";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#FFFFFF] backdrop-blur ">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Sammunat</h1>

        <ul className="text-xl font-bold md:flex gap-8">
          <li className="hover:text-[#B8FF65] cursor-pointer">
            <Link
              to="home"
              smooth={true}
              duration={500}
              offset={-80}
              className=""
            >
              Home
            </Link>
          </li>
          <li className="hover:text-[#B8FF65] cursor-pointer">
            <Link
              to="service"
              smooth={true}
              duration={500}
              offset={-80}
              className=""
            >
              Service
            </Link>
          </li>
          <li className="hover:text-[#B8FF65] cursor-pointer">
            <Link
              to="work"
              smooth={true}
              duration={500}
              offset={-80}
              className=""
            >
              Work
            </Link>
          </li>
          <li className="hover:text-[#B8FF65] cursor-pointer">
            <Link
              to="about"
              smooth={true}
              duration={500}
              offset={-80}
              className=""
            >
              About
            </Link>
          </li>
          <li className="hover:text-[#B8FF65] cursor-pointer">
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              className=""
            >
              Contact
            </Link>
          </li>
        </ul>

        <button className="font-bold md:block px-6 py-2 bg-[#1E1E1E] hover:text-[#1E1E1E] hover:bg-[#B8FF65] text-white rounded-lg">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
