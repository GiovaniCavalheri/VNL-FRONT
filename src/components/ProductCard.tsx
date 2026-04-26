import type { Product } from "../types";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {product.imageUrl ? (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
          <span className="text-gray-400">Sem imagem</span>
        </div>
      )}

      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
        {product.description && (
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
            {product.description}
          </p>
        )}
        <p className="text-xl font-bold text-black mt-2">
          R$ {product.price.toFixed(2)}
        </p>
        <Link
          to={`/products/${product.id}`}
          className="mt-3 block text-center bg-black text-white py-2 rounded hover:bg-gray-800 transition-colors"
        >
          Ver detalhes
        </Link>
      </div>
    </div>
  );
}
