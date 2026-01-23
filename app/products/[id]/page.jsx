import Navbar from "@/app/ui/components/Navbar";
import Image from "next/image";
// import { useRouter } from "next/navigation";
// const router = useRouter();

export default async function Page({ params }) {
  const { id } = await params;
  const searchKey = id-1;
  console.log(searchKey);
  const response = await fetch("https://fakestoreapi.com/products", {
    next: { revalidate: 3600 },
  }).then((res) => res.json());

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-gray-100 rounded-2xl p-8 flex items-center justify-center">
          <Image
            src={response[searchKey].image === undefined ? "/placeholder.png" : response[searchKey].image}
            alt={response[searchKey].title}
            width={350}
            height={350}
            className="object-contain"
          />
        </div>

        <div className="flex flex-col justify-between space-y-6">
          <div>
            <p className="text-sm uppercase tracking-wide text-gray-500">
              {response[searchKey].category}
            </p>

            <h1 className="text-4xl font-semibold mt-2">
              {response[searchKey].title}
            </h1>

            <p className="mt-4 text-gray-600 leading-relaxed">
              {response[searchKey].description}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-3xl font-bold">
              ${response[searchKey].price}
            </span>
            <span className="text-gray-500">
              ⭐ {response[searchKey].rating.rate} (
              {response[searchKey].rating.count} reviews)
            </span>
          </div>

          <div className="flex gap-4">
            <button className="bg-black text-white px-6 py-3 rounded-xl">
              Add to Cart
            </button>
            <button
            //   onClick={() => router.push("/products")}
              className="border border-black px-6 py-3 rounded-xl"
            >
              Explore More Products
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
