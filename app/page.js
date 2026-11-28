import Navbar from "./ui/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div 
      className="relative flex justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1768725842665-51ed484b36f4?q=80&w=2071&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="m-5 absolute w-11/12 min-h-[91.6667%] bg-black/60 rounded-4xl text-white text-center p-4 sm:p-6 lg:p-8 z-10">
        <Navbar />

        <div className="flex-col justify-center mt-24 sm:mt-28 lg:mt-36 pb-10 sm:pb-14 lg:pb-20 space-y-10 lg:space-y-16">
          
          {/* Heading */}
          <div className="text-start lg:w-6xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-medium">
              Elevate your shopping experience with Us
            </h1>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 lg:gap-x-4 items-start">
            <button className="bg-white text-black px-8 py-4 rounded-4xl text-lg lg:text-xl">
              Learn more
            </button>

            <button className="bg-white text-black rounded-4xl">
              <Image
                alt="Arrow"
                width={60}
                height={60}
                className="rounded-3xl p-2 rotate-315 hover:rotate-0 transition-transform"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnhN_T4CZG1nxpcr5dO9lhsizeYdFqvCt_LA&s"
              />
            </button>
          </div>

          {/* Text Content */}
          <div>
            <p className="text-sm sm:text-base lg:text-lg font-medium lg:w-1/4 text-start pb-4">
              #GENZ LUXURY BRAND
            </p>

            <p className="text-sm sm:text-base lg:text-lg/snug font-light lg:w-1/4 text-start">
              Experience effortless shopping with carefully curated products,
              seamless navigation, secure payments, and fast delivery and
              designed to make every purchase simple, smooth, and satisfying.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
