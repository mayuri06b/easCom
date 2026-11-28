"use client";

import Image from "next/image";
import Navbar from "../ui/components/Navbar";
import { useCart } from "../context/CartContext";
import Footer from "../ui/components/Footer";

export default function CartPage() {
  const { cartItems, removeFromCart, increaseQty, decreaseQty } = useCart();

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-[70vh]">
          <p className="text-xl border-2 border-black px-6 py-4 rounded-xl">
            🛒 Your cart is empty — start shopping!
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      {" "}
      <div className="min-h-screen flex flex-col">
        <main className="flex-1">
          <Navbar />

          <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-semibold mb-6">Your Cart</h1>

            {/* Cart Items */}
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white shadow-md rounded-2xl p-4"
                >
                  <div className="flex items-center gap-6">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={100}
                      height={100}
                      className="rounded-xl object-contain"
                    />

                    <div>
                      <h2 className="font-medium text-lg line-clamp-1">
                        {item.title}
                      </h2>
                      <p className=" mt-1">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <div className="flex items-center gap-3 mt-2 w-fit border rounded-md">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="w-8 h-8 font-bold text-xl hover:bg-black hover:text-white"
                        >
                          -
                        </button>

                        <span className="font-semibold">{item.quantity}</span>

                        <button
                          onClick={() => increaseQty(item.id)}
                          className="w-8 h-8 text-xl font-bold hover:bg-black hover:text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="border px-4 py-2 rounded-full text-sm hover:bg-black hover:text-white transition"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Checkout Section */}
            <div className="mt-10 flex justify-between items-center border-t pt-6">
              <p className="text-2xl font-semibold">
                Total: ${totalAmount.toFixed(2)}
              </p>

              <button className="bg-black text-white px-10 py-4 rounded-full text-lg hover:opacity-90">
                Proceed to Checkout
              </button>
            </div>
          </div>
          
        </main>
        <Footer />
      </div>
    </>
  );
}
