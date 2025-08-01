import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.in/api/products/${id}`)
      .then((res) => setProduct(res.data.product))
      .catch((err) => console.error("Failed to fetch product:", err));
  }, [id]);

  if (!product) return <p className="p-4">Loading...</p>;
  console.log(product);
  console.log("Image URL:", product.image);

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <img
        src={product.image}
        className="h-64 mx-auto mb-4"
        alt={product.title}
      />
      <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
      <p className="mb-2">{product.description}</p>
      <p className="text-sm italic">Category: {product.category}</p>
      <p className="text-lg font-semibold mt-2 text-green-600">
        ${product.price}
      </p>
    </div>
  );
};

export default ProductDetails;
