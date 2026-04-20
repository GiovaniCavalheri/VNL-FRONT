import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export function Register() {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
    const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleRegister() {
    try {
      await register(name, email, password);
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
      <button onClick={handleRegister}>Entrar</button>
      {error && <p>{error}</p>}
    </div>
  );
}
