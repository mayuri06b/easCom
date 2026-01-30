"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/app/context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cartItems } = useCart();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="relative w-full flex z-50">
      {/* DESKTOP NAVBAR (UNCHANGED) */}
      <div className="hidden lg:flex w-2/3 justify-between items-center pl-3 pr-6 pt-2 pb-2 text-lg rounded-4xl bg-white text-black">
        <Link href="/" className="font-medium px-3 py-1 text-3xl">
          easCom
        </Link>

        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <div className="flex items-center gap-6">
          <Link href="/admin">
            <button className="border-2 px-5 py-2 rounded-4xl bg-black text-white">
              Admin
            </button>
          </Link>

          <Link href="/cart" className="relative inline-block">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="25"
              fill="currentColor"
              className="bi bi-cart"
              viewBox="0 0 16 16"
            >
              <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
            </svg>
            {totalItems > 0 && (
              <div className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </div>
            )}
            
          </Link>
        </div>
      </div>

      {/* MOBILE NAVBAR */}
      <div className="lg:hidden w-11/12 flex text-black justify-between items-center px-4 py-3 bg-white rounded-3xl">
        <Link href="/" className="text-2xl font-medium">
          easCom
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="text-3xl font-bold text-black"
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div
          className="lg:hidden absolute top-full mt-3 w-11/12  
                grid grid-cols-2 gap-4
                bg-white text-black rounded-3xl shadow-xl p-6 text-center text-lg"
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="pl-5 pr-5 py-2 border-2 border-black m-1 rounded-4xl"
          >
            Home
          </Link>
          <Link
            href="/products"
            onClick={() => setOpen(false)}
            className="pl-5 pr-5 py-2 border-2 border-black m-1 rounded-4xl"
          >
            Products
          </Link>
          <Link href="/admin" onClick={() => setOpen(false)}>
            <button className="border-2 px-5 py-2 rounded-4xl m-1 bg-black text-white">
              -Admin-
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
