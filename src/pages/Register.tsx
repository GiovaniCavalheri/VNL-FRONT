import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import logo from "../assets/logo.png";

export function Register() {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleRegister() {
    setError("");
    setLoading(true);
    try {
      await register(name, email, password);
      navigate("/login");
    } catch {
      setError("Erro ao cadastrar. Verifique os dados.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "#0e1421" }}
    >
      <div
        className="w-full max-w-md p-10"
        style={{
          border: "1px solid rgba(201,169,110,0.2)",
          background: "rgba(14,20,33,0.8)",
        }}
      >
        <div className="flex justify-center mb-8">
          <img
            src={logo}
            alt="VN Style"
            className="h-20 object-contain"
            style={{ filter: "drop-shadow(0 0 8px rgba(201,169,110,0.3))" }}
          />
        </div>

        <p
          className="text-center text-xs tracking-widest uppercase mb-8"
          style={{ color: "#c9a96e", letterSpacing: "0.3em" }}
        >
          ✦ Crie sua conta ✦
        </p>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Nome completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 text-sm outline-none"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(201,169,110,0.3)",
              color: "#f5f0e8",
            }}
          />
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 text-sm outline-none"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(201,169,110,0.3)",
              color: "#f5f0e8",
            }}
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 text-sm outline-none"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(201,169,110,0.3)",
              color: "#f5f0e8",
            }}
          />

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full py-3 text-sm tracking-widest uppercase transition-all hover:opacity-80 disabled:opacity-50 mt-2"
            style={{
              background: "linear-gradient(135deg, #c9a96e, #b8862a)",
              color: "#0e1421",
              letterSpacing: "0.2em",
            }}
          >
            {loading ? "Cadastrando..." : "Cadastrar"}
          </button>

          <div
            className="w-16 h-px mx-auto my-2"
            style={{ background: "rgba(201,169,110,0.3)" }}
          />

          <p
            className="text-center text-xs"
            style={{ color: "rgba(245,240,232,0.5)" }}
          >
            Já tem conta?{" "}
            <Link
              to="/login"
              className="transition-opacity hover:opacity-70"
              style={{ color: "#c9a96e" }}
            >
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
