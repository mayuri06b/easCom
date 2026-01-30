"use client";

import Navbar from "@/app/ui/components/Navbar";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext";
import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// const router = useRouter();

export default function Page({ params }) {
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      const { id } = await params;
      const searchKey = id - 1;
      const response = await fetch("https://fakestoreapi.com/products", {
        next: { revalidate: 3600 },
      }).then((res) => res.json());
      setProduct(response[searchKey]);
      setLoading(false);
    }
    fetchProduct();
  }, [params]);

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-gray-100 rounded-2xl p-8 flex items-center justify-center">
          <Image
            src={
              product?.image === undefined ? "/placeholder.png" : product?.image
            }
            alt={product?.title}
            width={350}
            height={350}
            className="object-contain"
          />
        </div>

        <div className="flex flex-col justify-between space-y-6">
          <div>
            <p className="text-sm uppercase tracking-wide text-gray-500">
              {product?.category}
            </p>

            <h1 className="text-4xl font-semibold mt-2">{product?.title}</h1>

            <p className="mt-4 text-gray-600 leading-relaxed">
              {product?.description}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-3xl font-bold">${product?.price}</span>
            <span className="text-gray-500">
              ⭐ {product?.rating?.rate} ({product?.rating?.count} reviews)
            </span>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => addToCart(product) }
              className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
            >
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
