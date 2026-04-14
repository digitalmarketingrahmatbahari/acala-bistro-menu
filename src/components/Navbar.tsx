import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-black text-white p-4 flex gap-6">
      <Link to="/" className="hover:text-gray-300">
        Home
      </Link>
      <Link to="/nusa-dua" className="hover:text-gray-300">
        Menu Nusa Dua
      </Link>
      <Link to="/nusa-lembongan" className="hover:text-gray-300">
        Menu Nusa Lembongan
      </Link>
    </nav>
  );
};

export default Navbar;
