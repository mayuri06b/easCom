import Link from "next/link";

export default function Navbar(){
    return (
        <div className="w-1/3 flex justify-between pl-5 pr-5 pt-3 pb-3 m-2 text-lg rounded-4xl bg-black text-white">
        <Link href={'/'} className="font-bold">Logo</Link>
        <Link href={'/'}><p>Home</p></Link>
        <Link href={'/products'}><p>Products</p></Link>
        <Link href={'/products'}><p>Contact</p></Link>
        </div>
    );
} 