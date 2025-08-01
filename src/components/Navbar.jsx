import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">
        🛒 FakeStore
      </Link>

      <div className="space-x-4 text-sm">
        <Link to="/" className="hover:text-yellow-400">
          Home
        </Link>
        <Link to="/cart" className="hover:text-yellow-400">
          Profile
        </Link>
        <Link to="/about" className="hover:text-yellow-400">
          About
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
