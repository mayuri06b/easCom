"use client";

import SubmitMessage from "@/app/ui/components/SubmitMessage";
import Cart from "@/app/ui/components/Cart";

import { useState } from "react";
import Navbar from "@/app/ui/components/Navbar";

export default function Page() {
  const[success, setSuccess] = useState(false);
  const[showData, setShowData] = useState(false);
  const[cart, setCart] = useState([]);
  const [details, setDetails] = useState({
    title: "",
    description: "",
    price: 0,
    category: "",
    image: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();
    console.log(details);
    await fetch("/api/form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(details),
    });
    setSuccess(true);

    setTimeout(()=>{
        setSuccess(false);
    },3000);
  }

  async function displayDetails() {
    const response = await fetch("/api/form", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    setCart(await response.json());
    console.log(cart);
    setShowData(true);
  }
  return (
  <>
  <Navbar />
    <div className="max-w-xl mx-auto mt-12 bg-white shadow-lg rounded-2xl p-8">

      <h2 className="text-2xl font-semibold mb-6 text-center">
        Request a Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          placeholder="Product Title"
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          required
          onChange={(e) => setDetails({ ...details, title: e.target.value })}
        />

        <textarea
          placeholder="Product Description"
          className="w-full border rounded-lg px-4 py-2 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-black"
          required
          onChange={(e) =>
            setDetails({ ...details, description: e.target.value })
          }
        />

        <div className="grid grid-cols-2 gap-4">
          <input
            type="Number"
            placeholder="Price"
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            required
            onChange={(e) =>
              setDetails({ ...details, price: e.target.value })
            }
          />

          <input
            placeholder="Category"
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            required
            onChange={(e) =>
              setDetails({ ...details, category: e.target.value })
            }
          />
        </div>

        <input
          placeholder="Image URL"
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          required
          onChange={(e) =>
            setDetails({ ...details, image: e.target.value })
          }
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-xl text-lg hover:opacity-90 transition"
        >
          Submit Request
        </button>

      </form>
    </div>

    {/* Success Message */}
    <div className="flex items-center justify-center">
      {success && <SubmitMessage />}
    </div>

    {/* Actions */}
    <div className="flex justify-center mt-6">
      <button
        onClick={displayDetails}
        className="border border-black px-8 py-2 rounded-xl hover:bg-black hover:text-white transition"
      >
        View Requested Products
      </button>
    </div>

    {showData && <Cart cart={cart} setCart={setCart} />}
  </>
);

}
