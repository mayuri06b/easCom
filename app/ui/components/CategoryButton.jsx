"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

export default function CategoryButton({ name, active }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleFilter() {
    const params = new URLSearchParams(searchParams);
    if (name === "all") {
      params.delete("category");
    } else {
      params.set("category", name);
    }
    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <button
      onClick={handleFilter}
      className={`px-4 py-2 m-2 rounded-full border capitalize whitespace-nowrap ${
        active ? "bg-black text-white" : "bg-gray-100"
      }`}
    >
      {name}
    </button>
  );
}
