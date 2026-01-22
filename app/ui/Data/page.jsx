'use client'

export default function Data() {
    async function handleClick(){
        const response= await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        console.log(data);
    }
    return (
        <div>
            <button onClick={handleClick}>Fetch data</button>
        </div>
    );
}