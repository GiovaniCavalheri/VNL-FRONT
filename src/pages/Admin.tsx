import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "react-router-dom";

interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  product?: { name: string };
}

interface Order {
  id: string;
  userId: string;
  status: string;
  total: number;
  createdAt: string;
  items: OrderItem[];
  user?: { name: string };
}

const statusOptions = [
  "PENDENTE",
  "CONFIRMADO",
  "ENVIADO",
  "ENTREGUE",
  "CANCELADO",
];

const statusLabel: Record<string, { label: string; color: string }> = {
  PENDENTE: { label: "Pendente", color: "#c9a96e" },
  CONFIRMADO: { label: "Confirmado", color: "#4ade80" },
  ENVIADO: { label: "Enviado", color: "#60a5fa" },
  ENTREGUE: { label: "Entregue", color: "#34d399" },
  CANCELADO: { label: "Cancelado", color: "#f87171" },
};



export function Admin() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [message, setMessage] = useState("");

async function fetchOrders() {
  try {
    const response = await api.get("/admin/orders");
    setOrders(response.data);
  } catch {
    setOrders([]);
  } finally {
    setLoading(false);
  }
}

useEffect(() => {
  async function loadOrders() {
    try {
      const response = await api.get("/admin/orders");
      setOrders(response.data);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }
  loadOrders();
}, []);


  async function handleUpdateStatus(orderId: string, status: string) {
    setUpdating(orderId);
    try {
      await api.patch(`/admin/orders/${orderId}/status`, { status });
      setMessage("Status atualizado!");
      fetchOrders();
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setMessage("Erro ao atualizar status.");
    } finally {
      setUpdating(null);
    }
  }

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
          Carregando...
        </p>
      </div>
    );
  }
<Link
  to="/admin/products"
  className="px-8 py-3 text-xs tracking-widest uppercase transition-all hover:opacity-80"
  style={{
    border: "1px solid rgba(201,169,110,0.3)",
    color: "#c9a96e",
    letterSpacing: "0.2em",
  }}
>
  Gerenciar Produtos
</Link>;

  return (
    
    <div
      className="min-h-screen px-4 md:px-16 py-12"
      style={{ background: "#0e1421" }}
    >
      <div className="max-w-6xl mx-auto">
        <p
          className="text-xs tracking-widest uppercase mb-3 text-center"
          style={{ color: "#c9a96e", letterSpacing: "0.3em" }}
        >
          Restrito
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
          Painel Administrativo
        </h1>
        <div
          className="w-16 h-px mx-auto mb-4"
          style={{ background: "#c9a96e" }}
        />

        <p
          className="text-center text-sm mb-10"
          style={{ color: "rgba(245,240,232,0.4)" }}
        >
          {orders.length} pedido{orders.length !== 1 ? "s" : ""} encontrado
          {orders.length !== 1 ? "s" : ""}
        </p>

        {message && (
          <p className="text-center text-sm mb-6" style={{ color: "#4ade80" }}>
            {message}
          </p>
        )}

        {orders.length === 0 ? (
          <div
            className="text-center py-20"
            style={{ border: "1px solid rgba(201,169,110,0.2)" }}
          >
            <p className="text-sm" style={{ color: "rgba(245,240,232,0.5)" }}>
              Nenhum pedido encontrado.
            </p>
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
                        style={{ color: "rgba(245,240,232,0.4)" }}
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

                    <div>
                      <p
                        className="text-xs tracking-widest uppercase mb-1"
                        style={{ color: "rgba(245,240,232,0.4)" }}
                      >
                        Cliente
                      </p>
                      <p className="text-sm" style={{ color: "#f5f0e8" }}>
                        {order.user?.name ?? "—"}
                      </p>
                    </div>

                    <div>
                      <p
                        className="text-xs tracking-widest uppercase mb-1"
                        style={{ color: "rgba(245,240,232,0.4)" }}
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

                    <div>
                      <p
                        className="text-xs tracking-widest uppercase mb-1"
                        style={{ color: "rgba(245,240,232,0.4)" }}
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

                    <div>
                      <p
                        className="text-xs tracking-widest uppercase mb-2"
                        style={{ color: "rgba(245,240,232,0.4)" }}
                      >
                        Status
                      </p>
                      <span
                        className="text-xs tracking-widest uppercase px-3 py-1"
                        style={{
                          color: status.color,
                          border: `1px solid ${status.color}`,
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
                      <div key={item.id} className="flex justify-between">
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

                  <div
                    className="w-full h-px mb-4"
                    style={{ background: "rgba(201,169,110,0.1)" }}
                  />

                  <div className="flex flex-wrap gap-2">
                    {statusOptions.map((s) => (
                      <button
                        key={s}
                        disabled={order.status === s || updating === order.id}
                        onClick={() => handleUpdateStatus(order.id, s)}
                        className="px-4 py-1.5 text-xs tracking-widest uppercase transition-all hover:opacity-80 disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{
                          border: `1px solid ${statusLabel[s]?.color ?? "#c9a96e"}`,
                          color:
                            order.status === s
                              ? "#0e1421"
                              : (statusLabel[s]?.color ?? "#c9a96e"),
                          background:
                            order.status === s
                              ? (statusLabel[s]?.color ?? "#c9a96e")
                              : "transparent",
                        }}
                      >
                        {updating === order.id
                          ? "..."
                          : (statusLabel[s]?.label ?? s)}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
