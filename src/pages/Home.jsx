import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <>
      <Navbar />

      <main id="home" className="pt-24 pb-10 flex flex-col justify-center items-center overflow-x-hidden">
        
        {/* Hero Section Container */}
        <section className="w-full flex flex-col items-center px-4 sm:px-6">
          
          {/* Green Box */}
          <div className="bg-[#B8FF65] w-full max-w-6xl rounded-2xl md:rounded-[2.5rem] flex flex-col justify-center items-center text-center px-6 py-10 md:py-20 shadow-sm">
            
            {/* Heading: Smaller on mobile (3xl), larger on desktop (5xl/6xl) */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1E1E1E] mb-6 leading-tight max-w-4xl">
              Crafting Project Specific Solutions with Expertise.
            </h1>

            {/* Paragraph: Optimized width and font size */}
            <p className="max-w-2xl text-[#1E1E1E] text-base sm:text-lg md:text-xl font-medium leading-relaxed">
              We're a creative company that focuses on establishing long-term
              partnerships with customers.
            </p>
          </div>

          {/* Button Container */}
          {/* Mobile: Flex Column (Stack) | Desktop: Flex Row (Side-by-side) */}
          <div className="flex flex-col md:flex-row gap-4 mt-8 w-full md:w-auto px-2 md:px-0">
            
            <button className="bg-[#1E1E1E] text-white text-lg md:text-xl font-bold py-4 px-8 md:px-12 rounded-full w-full md:w-auto hover:bg-gray-800 transition-colors">
              Explore More
            </button>
            
            <button className="bg-[#B8FF65] text-[#1E1E1E] text-lg md:text-xl font-bold py-4 px-8 md:px-12 rounded-full w-full md:w-auto border-2 border-[#B8FF65] hover:bg-transparent hover:border-[#1E1E1E] transition-all">
              Contact Us
            </button>
            
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;