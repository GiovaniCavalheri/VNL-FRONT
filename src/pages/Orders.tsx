import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  product?: { name: string };
}

interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  items: OrderItem[];
  whatsappLink?: string;
}

const statusLabel: Record<string, { label: string; color: string }> = {
  PENDENTE: { label: "Pendente", color: "#c9a96e" },
  CONFIRMADO: { label: "Confirmado", color: "#4ade80" },
  ENVIADO: { label: "Enviado", color: "#60a5fa" },
  ENTREGUE: { label: "Entregue", color: "#34d399" },
  CANCELADO: { label: "Cancelado", color: "#f87171" },
};

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await api.get(`/users/${userId}/orders`);
        setOrders(response.data);
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, [userId]);

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "#0e1421" }}
      >
        <p
          className="text-xs tracking-widest uppercase"
          style={{ color: "#c9a96e" }}
        >
          Carregando pedidos...
        </p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen px-4 md:px-16 py-12"
      style={{ background: "#0e1421" }}
    >
      <div className="max-w-4xl mx-auto">
        <p
          className="text-xs tracking-widest uppercase mb-3 text-center"
          style={{ color: "#c9a96e", letterSpacing: "0.3em" }}
        >
          Histórico
        </p>
        <h1
          className="text-center mb-2"
          style={{
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            fontWeight: 300,
            color: "#f5f0e8",
            letterSpacing: "0.05em",
          }}
        >
          Meus Pedidos
        </h1>
        <div
          className="w-16 h-px mx-auto mb-10"
          style={{ background: "#c9a96e" }}
        />

        {orders.length === 0 ? (
          <div
            className="text-center py-20"
            style={{ border: "1px solid rgba(201,169,110,0.2)" }}
          >
            <p
              className="text-sm mb-6"
              style={{ color: "rgba(245,240,232,0.5)" }}
            >
              Você ainda não realizou nenhum pedido.
            </p>
            <button
              onClick={() => navigate("/")}
              className="px-8 py-3 text-xs tracking-widest uppercase transition-all hover:opacity-80"
              style={{
                background: "linear-gradient(135deg, #c9a96e, #b8862a)",
                color: "#0e1421",
                letterSpacing: "0.2em",
              }}
            >
              Ver Produtos
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {orders.map((order) => {
              const status = statusLabel[order.status] ?? {
                label: order.status,
                color: "#c9a96e",
              };
              return (
                <div
                  key={order.id}
                  className="p-6"
                  style={{
                    border: "1px solid rgba(201,169,110,0.2)",
                    background: "rgba(14,20,33,0.5)",
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <p
                        className="text-xs tracking-widest uppercase mb-1"
                        style={{
                          color: "rgba(245,240,232,0.4)",
                          letterSpacing: "0.15em",
                        }}
                      >
                        Pedido
                      </p>
                      <p
                        className="text-xs font-mono"
                        style={{ color: "rgba(245,240,232,0.6)" }}
                      >
                        #{order.id.slice(0, 8).toUpperCase()}
                      </p>
                    </div>

                    <div className="text-center">
                      <p
                        className="text-xs tracking-widest uppercase mb-1"
                        style={{
                          color: "rgba(245,240,232,0.4)",
                          letterSpacing: "0.15em",
                        }}
                      >
                        Data
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "rgba(245,240,232,0.6)" }}
                      >
                        {new Date(order.createdAt).toLocaleDateString("pt-BR")}
                      </p>
                    </div>

                    <div className="text-center">
                      <p
                        className="text-xs tracking-widest uppercase mb-1"
                        style={{
                          color: "rgba(245,240,232,0.4)",
                          letterSpacing: "0.15em",
                        }}
                      >
                        Total
                      </p>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: "#c9a96e" }}
                      >
                        R$ {order.total.toFixed(2)}
                      </p>
                    </div>

                    <div className="text-center">
                      <p
                        className="text-xs tracking-widest uppercase mb-1"
                        style={{
                          color: "rgba(245,240,232,0.4)",
                          letterSpacing: "0.15em",
                        }}
                      >
                        Status
                      </p>
                      <span
                        className="text-xs tracking-widest uppercase px-3 py-1"
                        style={{
                          color: status.color,
                          border: `1px solid ${status.color}`,
                          letterSpacing: "0.1em",
                        }}
                      >
                        {status.label}
                      </span>
                    </div>
                  </div>

                  <div
                    className="w-full h-px mb-4"
                    style={{ background: "rgba(201,169,110,0.1)" }}
                  />

                  <div className="flex flex-col gap-2 mb-4">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center"
                      >
                        <p
                          className="text-sm"
                          style={{ color: "rgba(245,240,232,0.7)" }}
                        >
                          {item.product?.name ?? item.productId} x
                          {item.quantity}
                        </p>
                        <p className="text-sm" style={{ color: "#c9a96e" }}>
                          R$ {(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {order.whatsappLink && order.status === "PENDENTE" && (
                    <a
                      href={order.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-6 py-2 text-xs tracking-widest uppercase transition-all hover:opacity-80"
                      style={{
                        background: "linear-gradient(135deg, #25d366, #128c7e)",
                        color: "#fff",
                        letterSpacing: "0.15em",
                      }}
                    >
                      Confirmar via WhatsApp
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <button
          onClick={() => navigate("/")}
          className="block mx-auto mt-10 text-xs tracking-widest uppercase transition-opacity hover:opacity-70 cursor-pointer"
          style={{ color: "rgba(245,240,232,0.4)", letterSpacing: "0.15em" }}
        >
          ← Voltar para a loja
        </button>
      </div>
    </div>
  );
}
