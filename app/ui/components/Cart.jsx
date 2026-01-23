import Image from "next/image";

export default function Cart({ cart }) {
  // EMPTY STATE
  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <p className="text-2xl font-semibold">Your cart is feeling lonely 🛒</p>
        <p className="text-gray-500 max-w-sm">
          Nothing here yet. Explore our collection and add something amazing.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded-xl">
          Start Shopping →
        </button>
      </div>
    );
  }

  return (
    <>
      {/* CART GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {cart.map((item) => (
          <div
            key={item.title}
            className="group rounded-2xl bg-white/80 backdrop-blur-lg shadow-lg hover:shadow-2xl transition overflow-hidden"
          >
            {/* Image */}
            <div className="relative h-56 bg-gray-100">
              <Image
                src={item.imageUrl ?? "/placeholder.png"}
                alt={item.title}
                fill
                className="object-contain p-6 group-hover:scale-105 transition"
              />
            </div>

            {/* Content */}
            <div className="p-5 space-y-3">
              <span className="text-xs uppercase tracking-wide text-gray-500">
                {item.category}
              </span>

              <h2 className="font-medium line-clamp-2">{item.title}</h2>

              <p className="text-sm text-gray-500 line-clamp-2">
                {item.description}
              </p>

              <div className="flex items-center justify-between pt-2">
                <span className="text-lg font-semibold">${item.price}</span>
                <button className="text-sm border px-4 py-1 rounded-full hover:bg-black hover:text-white transition">
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CART SUMMARY */}
      <div className="max-w-6xl mx-auto mt-10 flex justify-between items-center p-6 rounded-2xl bg-black text-white">
        <p className="text-lg">
          Items in cart: <strong>{cart.length}</strong>
        </p>
        <button className="bg-white text-black px-6 py-3 rounded-xl font-medium">
          Proceed to Checkout
        </button>
      </div>
    </>
  );
}
