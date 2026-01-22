import Link from "next/link";

export default function Navbar() {
  return (
    <div className="w-2/3 flex justify-between items-center pl-3 pr-6 pt-2 pb-2 text-lg rounded-4xl bg-white text-black">
      <Link
        href={"/"}
        className="font-medium pl-3 pr-3 pt-1 pb-1 text-3xl rounded-4xl"
      >
        easCom
      </Link>
      <Link href={"/"}>
        <p>Home</p>
      </Link>
      <Link href={"/products"}>
        <p>Products</p>
      </Link>
      <Link href={"/contact"}>
        <p>Contact</p>
      </Link>
      <Link href={"/admin"}>
        {" "}
        <button className="border-2 pl-5 pr-5 pt-2 pb-2 rounded-4xl bg-black text-white">
          Admin
        </button>
      </Link>
    </div>
  );
}
