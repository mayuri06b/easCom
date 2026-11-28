import Image from "next/image";
import Button from "./Button";

export default function Card({ item }) {
  return (
    <div className="w-full rounded-2xl bg-white shadow-md hover:shadow-xl transition overflow-hidden">

      <div className="relative h-56 bg-gray-100">
        <Image
          src={item.image ?? "/placeholder.png"}
          alt={item.title}
          fill
          className="object-contain p-4"
        />
      </div>

      <div className="p-4 space-y-2">
        
        <h2 className="text-sm font-medium line-clamp-2">
          {item.title}
        </h2>

        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold">${item.price}</span>
          <span className="text-sm text-gray-500">
            ⭐ {item.rating.rate ?? "N/A"}
          </span>
        </div>

        <Button className="w-full">
          View Details
        </Button>
      </div>
    </div>
  );
}
