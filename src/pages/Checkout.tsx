import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  isPrimary: boolean;
}

export function Checkout() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [orderLink, setOrderLink] = useState<string | null>(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const cartId = localStorage.getItem("cartId");

  useEffect(() => {
    async function fetchAddresses() {
      try {
        const response = await api.get(`/users/${userId}/addresses`);
        setAddresses(response.data);
        const primary = response.data.find((a: Address) => a.isPrimary);
        if (primary) setSelectedAddress(primary.id);
      } catch {
        setError("Erro ao carregar endereços.");
      } finally {
        setLoading(false);
      }
    }
    fetchAddresses();
  }, [userId]);

  async function handleFinishOrder() {
    if (!selectedAddress) {
      setError("Selecione um endereço de entrega.");
      return;
    }

    try {
      const response = await api.post(`/users/${userId}/orders`, {
        cartId,
        addressId: selectedAddress,
      });

      setOrderLink(response.data.whatsappLink);
      localStorage.removeItem("cartId");
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || "Erro ao finalizar pedido.");
    }
  }

  if (loading) return <p className="text-center mt-10">Carregando...</p>;

  if (orderLink) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-lg text-center">
        <h1 className="text-2xl font-bold mb-4">Pedido Realizado! 🎉</h1>
        <p className="text-gray-600 mb-6">
          Clique no botão abaixo para confirmar seu pedido via WhatsApp.
        </p> 
        <a href={orderLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition-colors inline-block"
        >
          Confirmar via WhatsApp 
        </a>
        <button
          onClick={() => navigate("/")}
          className="block mx-auto mt-4 text-gray-500 underline text-sm"
        >
          Voltar para a loja
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-lg">
      <h1 className="text-2xl font-bold mb-6">Finalizar Pedido</h1>

      <h2 className="text-lg font-semibold mb-3">Selecione o endereço:</h2>

      {addresses.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-500 mb-4">
            Você não tem endereços cadastrados.
          </p>
          <button
            onClick={() => navigate("/addresses/new")}
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
          >
            Cadastrar Endereço
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3 mb-6">
          {addresses.map((address) => (
            <label
              key={address.id}
              className="p-4 cursor-pointer transition-all"
              style={{
                border:
                  selectedAddress === address.id
                    ? "1px solid #c9a96e"
                    : "1px solid rgba(201,169,110,0.2)",
                background:
                  selectedAddress === address.id
                    ? "rgba(201,169,110,0.1)"
                    : "rgba(14,20,33,0.5)",
                color: "#f5f0e8",
              }}
            >
              <input
                type="radio"
                name="address"
                value={address.id}
                checked={selectedAddress === address.id}
                onChange={() => setSelectedAddress(address.id)}
                className="mr-2"
                style={{ accentColor: "#c9a96e" }}
              />
              {address.street}, {address.city} - {address.state},{" "}
              {address.zipCode}
              {address.isPrimary && (
                <span
                  className="ml-2 text-xs px-2 py-0.5"
                  style={{
                    background: "linear-gradient(135deg, #51442b, #d99820)",
                    color: "#0e1421",
                  }}
                >
                  Principal
                </span>
              )}
            </label>
          ))}
        </div>
      )}

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      {addresses.length > 0 && (
        <button
          onClick={handleFinishOrder}
          className="w-full py-3 text-sm tracking-widest uppercase transition-all hover:opacity-80 cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #51442b, #d99820)",
            color: "#0e1421",
            letterSpacing: "0.2em",
          }}
        >
          Finalizar Pedido
        </button>
      )}

      <button
        onClick={() => navigate("/cart")}
        className="block mx-auto mt-4 text-xs tracking-widest uppercase transition-opacity hover:opacity-70 cursor-pointer"
        style={{ color: "rgba(245,240,232,0.4)", letterSpacing: "0.15em" }}
      >
        ← Voltar para o carrinho
      </button>
    </div>
  );
}