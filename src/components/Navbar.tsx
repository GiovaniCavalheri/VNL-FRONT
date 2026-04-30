import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import logo from "../assets/logo.png";
const token = localStorage.getItem("token");
const isAdmin = token
  ? JSON.parse(atob(token.split(".")[1])).role === "ADMIN"
  : false;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header style={{ background: "#0e1421" }}>
      <div
        className="w-full text-center py-2 text-xs tracking-widest"
        style={{ background: "#c9a96e", color: "#0e1421" }}
      >
        ✦ Frete grátis acima de R$ 500 · Coleção Copa 2026 ✦
      </div>

      <nav
        className="w-full flex items-center justify-between px-6 md:px-16 py-4"
        style={{
          borderBottom: "1px solid rgba(201,169,110,0.2)",
          backdropFilter: "blur(10px)",
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(14,20,33,0.97)",
        }}
      >
        <div className="hidden md:flex gap-8">
          <Link
            to="/"
            style={{ color: "rgba(245,240,232,0.7)" }}
            className="text-sm tracking-widest uppercase hover:opacity-70 transition-opacity"
          >
            Produtos
          </Link>
          <Link
            to="/orders"
            style={{ color: "rgba(245,240,232,0.7)" }}
            className="text-sm tracking-widest uppercase hover:opacity-70 transition-opacity"
          >
            Meus Pedidos
          </Link>
        </div>

        <Link
          to="/"
          className="flex-1 md:flex-none flex justify-center md:justify-center"
        >
          <img
            src={logo}
            alt="VN Style"
            className="h-12 md:h-14 object-contain"
            style={{ filter: "drop-shadow(0 0 8px rgba(201,169,110,0.4))" }}
          />
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {isAuthenticated && userName && (
            <span
              className="text-xs tracking-widest"
              style={{ color: "rgba(245,240,232,0.6)" }}
            >
              Olá,{" "}
              <span style={{ color: "#c9a96e" }}>{userName.split(" ")[0]}</span>
            </span>
          )}

          <Link
            to="/cart"
            style={{ color: "#c9a96e" }}
            className="hover:opacity-70 transition-opacity"
          >
            <svg
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </Link>

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="text-xs tracking-widest uppercase hover:opacity-70 transition-opacity flex items-center gap-2"
              style={{ color: "#c9a96e" }}
            >
              <svg
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Sair
            </button>
          ) : (
            <Link
              to="/login"
              className="text-xs tracking-widest uppercase hover:opacity-70 transition-opacity flex items-center gap-2"
              style={{ color: "#c9a96e" }}
            >
              <svg
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Entrar
            </Link>
          )}

          {isAdmin && (
            <Link
              to="/admin"
              style={{ color: "rgba(245,240,232,0.7)" }}
              className="text-sm tracking-widest uppercase hover:opacity-70 transition-opacity"
            >
              Admin
            </Link>
          )}
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setIsOpen((v) => !v)}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-6 h-0.5"
              style={{ background: "#c9a96e" }}
            />
          ))}
        </button>
      </nav>

      {isOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex flex-col items-center justify-center gap-8"
          style={{ background: "rgba(14,20,33,0.98)" }}
        >
          <button
            className="absolute top-6 right-6"
            onClick={() => setIsOpen(false)}
            style={{ color: "#c9a96e" }}
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {isAuthenticated && userName && (
            <span
              className="text-sm tracking-widest"
              style={{ color: "rgba(245,240,232,0.6)" }}
            >
              Olá,{" "}
              <span style={{ color: "#c9a96e" }}>{userName.split(" ")[0]}</span>
            </span>
          )}

          <Link
            to="/"
            style={{ color: "#c9a96e" }}
            className="text-xl tracking-widest uppercase"
            onClick={() => setIsOpen(false)}
          >
            Produtos
          </Link>
          <Link
            to="/orders"
            style={{ color: "#c9a96e" }}
            className="text-xl tracking-widest uppercase"
            onClick={() => setIsOpen(false)}
          >
            Meus Pedidos
          </Link>
          <Link
            to="/cart"
            style={{ color: "#c9a96e" }}
            className="text-xl tracking-widest uppercase"
            onClick={() => setIsOpen(false)}
          >
            Carrinho
          </Link>

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              style={{ color: "#c9a96e" }}
              className="text-xl tracking-widest uppercase"
            >
              Sair
            </button>
          ) : (
            <Link
              to="/login"
              style={{ color: "#c9a96e" }}
              className="text-xl tracking-widest uppercase"
              onClick={() => setIsOpen(false)}
            >
              Entrar
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
