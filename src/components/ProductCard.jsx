import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="border p-4 rounded shadow hover:scale-105 transition">
      <img src={product.image} alt={product.title} className="h-40 mx-auto" />
      <h2 className="font-bold mt-2 text-center">{product.title.slice(0, 20)}</h2>
      <p className="text-center text-sm">${product.price}</p>
      <Link to={`/product/${product.id}`}>
        <button className="mt-2 w-full bg-blue-500 text-white px-4 py-1 rounded">
          View
        </button>
      </Link>
    </div>
  );
};

export default ProductCard;
