"use client";

import SubmitMessage from "@/app/ui/components/SubmitMessage";
import Cart from "@/app/ui/components/Cart";

import { useState } from "react";

export default function Page() {
  const[success, setSuccess] = useState(false);
  const[showData, setShowData] = useState(false);
  const[cart, setCart] = useState([]);
  const [details, setDetails] = useState({
    title: "",
    description: "",
    price: 0,
    category: "",
    imageUrl: "",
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
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="title"
          className="border-black border-2 m-2 p-1 rounded-lg"
          required
          onChange={(e) => setDetails({ ...details, title: e.target.value })}
        />
        <input
          name="description"
          placeholder="description"
          className="border-black border-2 m-2 p-1 rounded-lg"
          required
          onChange={(e) => setDetails({ ...details, description: e.target.value})}
        />
        <input
          name="price"
          placeholder="price"
          className="border-black border-2 m-2 p-1 rounded-lg"
          required
          onChange={(e) => setDetails({ ...details, price: e.target.value })}
        />
        <input
          name="category"
          placeholder="category"
          className="border-black border-2 m-2 p-1 rounded-lg"
          required
          onChange={(e) => setDetails({ ...details, category: e.target.value })}
        />
        <input
          name="image-url"
          placeholder="image-url"
          className="border-black border-2 m-2 p-1 rounded-lg"
          required
          onChange={(e) => setDetails({ ...details, imageUrl: e.target.value })}
        />
        {/* <Link href={''}> */}
        <button
          type="submit"
          className="bg-black text-white pl-4 pr-4 pt-2 pb-2 border-2 rounded-4xl"
        >
          {" "}
          Submit{" "}
        </button>
        {/* </Link> */}
      </form>
      <center>{success && <SubmitMessage />}</center>
      <button
        onClick={displayDetails}
        className="border-2 border-black pt-2 pb-2 pl-7 pr-7 rounded-3xl"
      >
        Show Data
      </button>
      {showData && <Cart cart={cart}/>}
    </>
  );
}
