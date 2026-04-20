import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export function Login() {
  const { login } = useAuth();
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  async function handleLogin() {
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError("E-mail ou senha inválidos.");
    }
  }
  return (
    <div>
      <h1>VN Style</h1>
      <input
        type="email"
        placeholder="user@exemplo.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Entrar</button>
      {error && <p>{error}</p>}
    </div>
  );
}
