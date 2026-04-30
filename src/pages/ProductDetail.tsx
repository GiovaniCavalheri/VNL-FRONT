import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import type { Product } from "../types";
import { useAuth } from "../hooks/useAuth";

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  async function handleAddToCart() {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      const userId = localStorage.getItem("userId");

      let cartId = localStorage.getItem("cartId");

      if (!cartId) {
        const cartResponse = await api.post(`/users/${userId}/cart`, {});
        cartId = cartResponse.data.id;
        localStorage.setItem("cartId", cartId ?? "");
      }

      await api.post(`/cart/${cartId}/items`, {
        productId: id,
        quantity,
      });

      setMessage("Produto adicionado ao carrinho!");
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setMessage(error.response?.data?.message || "Erro ao adicionar.");
    }
  }

  if (loading) return <p className="text-center mt-10">Carregando...</p>;
  if (!product)
    return <p className="text-center mt-10">Produto não encontrado.</p>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full rounded-lg object-cover"
          />
        ) : (
          <div className="w-full h-80 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-gray-400">Sem imagem</span>
          </div>
        )}

        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          {product.description && (
            <p className="text-gray-600">{product.description}</p>
          )}
          <p className="text-2xl font-bold">R$ {product.price.toFixed(2)}</p>
          <p className="text-sm text-gray-500">
            Estoque: {product.stock} unidades
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-3 py-1 rounded text-lg transition-opacity hover:opacity-70 cursor-pointer"
              style={{
                background: "rgba(201,169,110,0.2)",
                color: "#c9a96e",
                border: "1px solid rgba(201,169,110,0.4)",
              }}
            >
              -
            </button>
            <span className="text-lg font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              className="px-3 py-1 rounded text-lg transition-opacity hover:opacity-70 cursor-pointer"
              style={{
                background: "rgba(201,169,110,0.2)",
                color: "#c9a96e",
                border: "1px solid rgba(201,169,110,0.4)",
              }}
            >
              +
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full py-3 text-sm tracking-widest uppercase transition-all hover:opacity-80 cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #c9a96e, #b8862a)",
              color: "#0e1421",
              letterSpacing: "0.4em",
            }}
          >
            Adicionar ao Carrinho
          </button>

          {message && (
            <p className="text-center text-sm text-green-600">{message}</p>
          )}

          <button
            onClick={() => navigate("/")}
            className="text-xs tracking-widest uppercase transition-opacity hover:opacity-70 cursor-pointer"
            style={{ color: "rgba(245,240,232,0.4)", letterSpacing: "0.15em" }}
          >
            ← Voltar para produtos
          </button>
        </div>
      </div>
    </div>
  );
}
