import Link from "next/link";

export default function Navbar(){
    return (
        <div className="w-2/3 flex justify-between items-center pl-3 pr-6 pt-3 pb-3 text-lg rounded-4xl bg-black text-white">
        <Link href={'/'} className="font-medium bg-white text-black pl-3 pr-3 pt-1 pb-1 text-3xl rounded-4xl">easCom</Link>
        <Link href={'/'}><p>Home</p></Link>
        <Link href={'/products'}><p>Products</p></Link>
        <Link href={'/products'}><p>Contact</p></Link>
        <button className="border-white border-2 pl-5 pr-5 pt-1 pb-1 rounded-4xl hover:bg-white hover:text-black">Admin</button>
        </div>
    );
} 