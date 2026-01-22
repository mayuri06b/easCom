'use client'

export default function Button({children}){
    return (
        <>
        <button className="bg-black text-white pl-4 pr-4 pt-2 pb-2 border-2 rounded-4xl">{children}</button>
        </>
    );
}