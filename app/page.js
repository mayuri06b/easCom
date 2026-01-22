import Navbar from "./ui/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex justify-center align-middle min-h-screen bg-[url('https://images.unsplash.com/photo-1591348278900-019a8a2a8b1d?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center">
      {/* Overlay div */}
      <div className="m-5 absolute w-11/12 h-11/12 bg-black/45 rounded-4xl text-white text-center p-8 z-10">
        <Navbar />
        <div className="bottom-0">
          <h1 className="text-6xl">Elevate your shopping experience with Us</h1>
          <div className="flex gap-x-4">
            <button className="bg-white text-black pl-5 pr-5 pt-3 pb-3 rounded-4xl text-xl hover:bg-white hover:text-black">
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
        </div>
      </div>
    </div>
  );
}
