import type { Product } from "../types";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
return (
  <div
    className="overflow-hidden transition-all duration-300 hover:scale-105 cursor-pointer group"
    style={{
      border: "1px solid rgba(201,169,110,0.2)",
      background: "rgba(14,20,33,0.8)",
    }}
  >
    {product.imageUrl ? (
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
        style={{ filter: "brightness(0.85)" }}
      />
    ) : (
      <div
        className="w-full h-56 flex items-center justify-center"
        style={{ background: "rgba(201,169,110,0.05)" }}
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{ color: "rgba(201,169,110,0.4)" }}
        >
          Sem imagem
        </span>
      </div>
    )}

    <div className="p-5">
      <p
        className="text-xs tracking-widest uppercase mb-1"
        style={{ color: "rgba(201,169,110,0.5)", letterSpacing: "0.15em" }}
      >
        VN Style
      </p>
      <h2
        className="text-sm mb-1 transition-colors group-hover:text-yellow-500"
        style={{ color: "#f5f0e8", fontWeight: 300, letterSpacing: "0.03em" }}
      >
        {product.name}
      </h2>
      {product.description && (
        <p
          className="text-xs mt-1 line-clamp-2"
          style={{ color: "rgba(245,240,232,0.45)", lineHeight: 1.7 }}
        >
          {product.description}
        </p>
      )}
      <p
        className="text-base mt-3 mb-4"
        style={{ color: "#c9a96e", fontWeight: 400 }}
      >
        R$ {product.price.toFixed(2)}
      </p>

      <div
        className="w-full h-px mb-4"
        style={{ background: "rgba(201,169,110,0.1)" }}
      />

      <Link
        to={`/products/${product.id}`}
        className="block text-center py-2.5 text-xs tracking-widest uppercase transition-all hover:opacity-80"
        style={{
          background: "linear-gradient(135deg, #c9a96e, #b8862a)",
          color: "#0e1421",
          letterSpacing: "0.2em",
        }}
      >
        Ver Detalhes
      </Link>
    </div>
  </div>
);
}
