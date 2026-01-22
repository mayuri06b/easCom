import Image from "next/image";

let i =0;
export default function Cart({cart}){
    {if (cart.length == 0) {
        return(<p className="text-lg p-3 m-3 border-2 border-black max-w-max rounded-lg">Nothing here yet 👀 Time to start shopping</p>);
    }}
    return(
    <>
    <div>
        {cart.map((item)=>(
            <div key={i++}>
                <Image alt='Product Image' 
                src={item.imageUrl} 
                width={150} 
                height={150} />
                <h1>{item.title}</h1>
                <p>{item.description}</p>
                <p>{item.price}</p>
                <p>{item.category}</p>
            </div> 
        ))}
    </div>
    <p>Hello their u have {cart.length}</p>
    </>);
}