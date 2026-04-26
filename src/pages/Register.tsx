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
      navigate("/login");
    } catch (err: any) {
      setError("Preenche corretamente os campos.");
    }
  }
  return (
    <div>
      <h1>VN Style</h1>
      <input
        type="name"
        placeholder="Informe Seu Nome:"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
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
      <button onClick={handleRegister}>Cadastrar-se</button>

      {error && <p>{error}</p>}
    </div>
  );
}
