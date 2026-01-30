"use client";

import Link from "next/link";

export default function Page() {
  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1581067141051-a7b799ba6814?q=80&w=1316&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      }}
    >
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="max-w-xl w-full bg-white/80 backdrop-blur-xl border border-black/10 rounded-3xl shadow-2xl p-10 text-center space-y-6">
          {/* Badge */}
          <span className="inline-block px-4 py-1 text-xs tracking-widest uppercase rounded-full border border-black text-black">
            Admin Area
          </span>

          {/* Heading */}
          <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
            Welcome to the Admin Section
          </h1>

          {/* Description */}
          <p className="text-gray-600 text-base leading-relaxed">
            This is your control center. From here, you can manage products,
            update listings, and keep everything running smoothly.
          </p>

          {/* CTA */}
          <Link href="/admin/add-product">
            <button className="mt-4 inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-3 rounded-2xl text-lg font-medium hover:scale-105 hover:shadow-xl transition-all duration-200">
              Add a New Product
              <span className="text-xl">→</span>
            </button>
          </Link>
      <div></div>
          <Link href="/">
            <button className="mt-4 inline-flex items-center justify-center gap-2 text-black border-2 border-black px-8 py-3 rounded-2xl text-lg font-medium hover:scale-105 hover:shadow-xl transition-all duration-200">
              Go to Dashboard
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
