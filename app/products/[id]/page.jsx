import Navbar from "@/app/ui/components/Navbar";

export default async function Page({params}){ 
    const {id} = await params;
    const searchKey = id;
    console.log(searchKey);
    const response = await fetch('https://fakestoreapi.com/products',{next:{revalidate: 3600 }}).then(res => res.json());

    return (
        <>
        <Navbar />
        <h1>This is {response[searchKey].title}</h1>
        </>

    );
}