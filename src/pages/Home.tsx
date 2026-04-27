import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { Product } from "../types";
import { ProductCard } from "../components/ProductCard";

export function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchProducts() {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
      setLoading(false);
    } catch {
      setLoading(false);
    }
  }
  fetchProducts();
}, []);

  if (loading) return <p className="text-center mt-10">Carregando...</p>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Produtos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
