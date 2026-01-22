import Navbar from "./ui/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div 
      className="relative flex justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1768725842665-51ed484b36f4?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"
      }}
    >
      {/* Overlay div */}
      <div className="m-5 absolute w-11/12 h-11/12 bg-black/60 rounded-4xl text-white text-center p-8 z-10">
        <Navbar />

        <div className="flex-col align-text-bottom justify-center mt-36 space-y-16">
          <div className="text-start w-6xl"><h1 className="text-8xl font-medium">Elevate your shopping experience with Us</h1></div>

          {/* Learn More BUtton  */}
          <div className="flex gap-x-4">
            <button className="bg-white text-black pl-10 pr-10 pt-3 pb-3 rounded-4xl text-xl hover:bg-white hover:text-black">
              Learn more
            </button>
            <button className="bg-white text-black rounded-4xl text-xl hover:bg-white hover:text-black">
              <Image
                alt="Arrw"
                width={60}
                height={60}
                className="rounded-3xl p-2 rotate-315 hover:rotate-0"
                src={
                  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnhN_T4CZG1nxpcr5dO9lhsizeYdFqvCt_LA&s"
                }
              />
            </button>
          </div>

          {/* Textual content below button */}
          <div className="">
            <p className="text-lg font-black w-1/4 text-start pb-4">
              #GENZ LUXURY BRAND
            </p>
            <p className="text-lg/snug font-light w-1/4 text-start">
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
