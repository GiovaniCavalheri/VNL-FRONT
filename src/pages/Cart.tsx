import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import type { Cart as CartType } from "../types";

export function Cart() {
  const [cart, setCart] = useState<CartType | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    async function fetchCart() {
      try {
        const response = await api.get(`/users/${userId}/cart`);
        setCart(response.data);
      } catch (err) {
        console.error(err);
        setCart(null);
      } finally {
        setLoading(false);
      }
    }
    fetchCart();
  }, [userId]);

  async function handleRemoveItem(productId: string) {
    const cartId = localStorage.getItem("cartId");
    await api.delete(`/cart/${cartId}/items/${productId}`);
    const response = await api.get(`/users/${userId}/cart`);
    setCart(response.data);
  }

  async function handleClearCart() {
    const cartId = localStorage.getItem("cartId");
    await api.delete(`/cart/${cartId}`);
    setCart(null);
    localStorage.removeItem("cartId");
  }

  const total =
    cart?.items.reduce((acc, item) => acc + item.price * item.quantity, 0) ?? 0;

  if (loading) return <p className="text-center mt-10">Carregando...</p>;

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Carrinho</h1>
        <p className="text-gray-500 mb-4">Seu carrinho está vazio.</p>
        <button
          onClick={() => navigate("/")}
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
        >
          Ver Produtos
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">Carrinho</h1>

      <div className="flex flex-col gap-4">
        {cart.items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border rounded-lg p-4"
          >
            <div>
              <p className="font-semibold">
                {item.product?.name ?? item.productId}
              </p>
              <p className="text-sm text-gray-500">
                Quantidade: {item.quantity}
              </p>
              <p className="text-sm font-bold">
                R$ {(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
            <button
              onClick={() => handleRemoveItem(item.productId)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Remover
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t pt-4">
        <p className="text-xl font-bold">Total: R$ {total.toFixed(2)}</p>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <button
          onClick={() => navigate("/checkout")}
          className="bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors"
        >
          Finalizar Pedido
        </button>
        <button
          onClick={handleClearCart}
          className="border border-red-500 text-red-500 py-2 rounded-lg hover:bg-red-50 transition-colors"
        >
          Limpar Carrinho
        </button>
        <button
          onClick={() => navigate("/")}
          className="text-gray-500 underline text-sm text-center"
        >
          Continuar Comprando
        </button>
      </div>
    </div>
  );
}
