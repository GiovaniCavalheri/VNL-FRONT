import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="bg-black p-4 text-white">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          VN Style
        </Link>

        <ul className="hidden md:flex space-x-6 items-center">
          <li>
            <Link to="/" className="hover:underline">
              Produtos
            </Link>
          </li>
          <li>
            <Link to="/cart" className="hover:underline">
              Carrinho
            </Link>
          </li>
          {isAuthenticated && (
            <li>
              <button onClick={handleLogout} className="hover:underline">
                Sair
              </button>
            </li>
          )}
        </ul>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "Fechar" : "Menu"}
        </button>
      </div>

      {isOpen && (
        <ul className="md:hidden mt-4 space-y-2">
          <li>
            <Link
              to="/"
              className="block py-2 px-4 hover:bg-gray-800"
              onClick={() => setIsOpen(false)}
            >
              Produtos
            </Link>
          </li>
          <li>
            <Link
              to="/cart"
              className="block py-2 px-4 hover:bg-gray-800"
              onClick={() => setIsOpen(false)}
            >
              Carrinho
            </Link>
          </li>
          {isAuthenticated && (
            <li>
              <button
                onClick={handleLogout}
                className="block py-2 px-4 hover:bg-gray-800 w-full text-left"
              >
                Sair
              </button>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
