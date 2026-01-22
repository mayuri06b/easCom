import Image from "next/image";
import Button from "./Button";

export default function Card(items) {
    const item = items.item
  return (
    <div className="flex-col items-center justify-between border-2 border-black-300 w-1/6 h-96 p-5 rounded-2xl">
      <h1>{item.title}</h1>
      <Image 
      width={150}
      height={150}
      src={item.image}
      alt="item-image"></Image>
      <p>{item.price}$</p>
      <Button> Show Description </Button>
    </div>
  );
}
