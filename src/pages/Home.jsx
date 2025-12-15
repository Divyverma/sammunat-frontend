import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <>
      <Navbar />

      <main id="home" className="pt-16 mb-10 flex flex-col justify-center items-center">
        <section className="w-full min-h-[60vh] flex justify-center items-start px-4">
          <div className="bg-[#B8FF65] w-full max-w-6xl mt-12 rounded-3xl flex flex-col justify-center items-center text-center px-6 py-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E1E1E] mb-4 leading-tight">
              Crafting Project Specific Solutions with Expertise.
            </h1>

            <p className="max-w-2xl text-[#1E1E1E] text-base sm:text-lg">
              We're a creative company that focuses on establishing long-term
              partnerships with customers.
            </p>
          </div>
        </section>
        <div >
          <button className="bg-[#1E1E1E] text-[#FFFF] text-2xl font-bold mx-3 px-20 py-4 rounded-4xl">
            Explore More
          </button>
          <button className="bg-[#B8FF65] text-[#1E1E1E] text-2xl font-bold mx-3 px-20 py-4 rounded-4xl">
            Contact Us
          </button>
        </div>
      </main>
    </>
  );
};

export default Home;
