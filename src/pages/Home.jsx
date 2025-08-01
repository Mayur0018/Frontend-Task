import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import axios from "axios";
const Home = () => {
  const [productsitems, setProductsitems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

   useEffect(() => {
    axios.get("https://fakestoreapi.in/api/products") 
      .then((res) => setProductsitems(res.data.products || [])) 
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  
  const filtered = productsitems.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="px-4 py-6">
      <input
        type="text"
        placeholder="Search product..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-6 p-2 w-full border border-gray-300 rounded"
      />

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.slice(0,10).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
