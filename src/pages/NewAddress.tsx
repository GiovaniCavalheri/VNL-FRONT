import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

export function NewAddress() {
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [isPrimary, setIsPrimary] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  async function handleSubmit() {
    setError("");
    setLoading(true);
    try {
      await api.post(`/users/${userId}/addresses`, {
        street,
        city,
        state,
        zipCode,
        isPrimary,
      });
      navigate("/checkout");
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || "Erro ao cadastrar endereço.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-lg">
      <h1 className="text-2xl font-bold mb-6">Novo Endereço</h1>

      <div className="flex flex-col gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700">
            Rua e Número
          </label>
          <input
            type="text"
            placeholder="Ex: Rua Brasil, 123"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Cidade</label>
          <input
            type="text"
            placeholder="Ex: São Paulo"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Estado</label>
          <input
            type="text"
            placeholder="Ex: SP"
            value={state}
            onChange={(e) => setState(e.target.value)}
            maxLength={2}
            className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">CEP</label>
          <input
            type="text"
            placeholder="Ex: 19000000"
            value={zipCode}
            onChange={(e) => setZipCode(e.target.value)}
            maxLength={8}
            className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isPrimary}
            onChange={(e) => setIsPrimary(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-gray-700">
            Definir como endereço principal
          </span>
        </label>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
        >
          {loading ? "Salvando..." : "Salvar Endereço"}
        </button>

        <button
          onClick={() => navigate("/checkout")}
          className="text-gray-500 underline text-sm text-center"
        >
          Voltar
        </button>
      </div>
    </div>
  );
}
