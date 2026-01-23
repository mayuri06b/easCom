// server component
import Card from "../ui/components/Card";
import Navbar from "../ui/components/Navbar";
import Footer from "../ui/components/Footer";
import SearchInput from "../ui/components/SearchInput";
import CategoryButton from "../ui/components/CategoryButton";

export default async function Page({ searchParams }) {
  const filters = await searchParams;
  const query = filters.query || "";
  const category = filters.category || "all";
  const res = await fetch("https://fakestoreapi.com/products");
  const res2 = await fetch("https://fakestoreapi.com/products/categories");
  const res3 = await fetch("http://localhost:3000/api/form");
  const cartItems = await res3.json();
  console.log('This are cart items ');
  console.log(cartItems);
  let categories = await res2.json();
  console.log(categories);
  let products = await res.json();
  products.push(...cartItems);

  if (query) {
    products = products.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase()),
    );
  }
  if (category && category !== "all") {
    products = products.filter((p) => p.category === category);
  }

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <SearchInput />
        <CategoryButton name="all" active={category || category === "all"} />
        
        {categories.map((cat) => (
          <CategoryButton key={cat} name={cat} active={category === cat} />
        ))}
        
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
