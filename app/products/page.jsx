// server component
import Card from "../ui/components/Card";
import Navbar from "../ui/components/Navbar";
import Footer from "../ui/components/Footer";
import SearchInput from "../ui/components/SearchInput";

export default async function Page({ searchParams }) {
  const { query, category } = await searchParams;

  const res = await fetch("https://fakestoreapi.com/products");
  let products = await res.json();

  if (query) {
    products = products.filter((p) => 
      p.title.toLowerCase().includes(query.toLowerCase())
    );
  }
  if (category && category !== 'all') {
    products = products.filter((p) => p.category === category);
  }

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <SearchInput /> 
        
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <a href={`/products/${product.id}`} key={product.id}>
              <Card item={product} />
            </a>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
