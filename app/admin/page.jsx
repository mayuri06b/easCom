'use client'
// import {appRouter} from 'next/navigation';
import Link from 'next/link';
import SubmitMessage from '../ui/components/SubmitMessage';

export default function Page() {
    // const router = appRouter();
    // function handleClick() {
        // router.push();
    // }
    return <div>
        <h1>Hello we are in the admin section!!</h1>
        <Link href={'/admin/add-product'}>
        <button className="bg-black text-white pl-4 pr-4 pt-2 pb-2 border-2 rounded-4xl">Start Shopping</button>
        </Link>
    </div>
}