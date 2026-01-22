'use client'

import Card from "../ui/components/Card";
import Footer from "../ui/components/Footer";
import Navbar from "../ui/components/Navbar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// const router = useRouter();

export default function Page() {
  const router = useRouter();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);
  
  function handleClick(id) {
    router.push(`/products/${id}`);
  }
  return (
    <div>
      <Navbar />
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
        {products.map((product) => (
          <div className="" key={product.id} onClick={() => handleClick(product.id)}>
            <Card key={product.id} item={product} />
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
