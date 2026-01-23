"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full flex z-50">
      {/* DESKTOP NAVBAR (UNCHANGED) */}
      <div className="hidden lg:flex w-2/3 justify-between items-center pl-3 pr-6 pt-2 pb-2 text-lg rounded-4xl bg-white text-black">
        <Link href="/" className="font-medium px-3 py-1 text-3xl">
          easCom
        </Link>

        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/contact">Contact</Link>

        <Link href="/admin">
          <button className="border-2 px-5 py-2 rounded-4xl bg-black text-white">
            Admin
          </button>
        </Link>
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
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="pl-5 pr-5 py-2 border-2 border-black m-1 rounded-4xl"
          >
            Contact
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
