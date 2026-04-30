import { useEffect, useState } from "react";
import { api } from "../services/api";

interface Category {
  id: string;
  name: string;
}

interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  imageUrl?: string;
  categoryId: string;
}

export function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [imageMode, setImageMode] = useState<"url" | "upload">("url");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get("/products"),
          api.get("/categories"),
        ]);
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch {
        setError("Erro ao carregar dados.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function openCreate() {
    setEditing(null);
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
    setImageUrl("");
    setImageMode("url");
    setCategoryId(categories[0]?.id ?? "");
    setShowForm(true);
  }

  function openEdit(product: Product) {
    setEditing(product);
    setName(product.name);
    setDescription(product.description ?? "");
    setPrice(String(product.price));
    setStock(String(product.stock));
    setImageUrl(product.imageUrl ?? "");
    setImageMode("url");
    setCategoryId(product.categoryId);
    setShowForm(true);
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "caggfxsx");
      const response = await fetch(
        "https://api.cloudinary.com/v1_1/dfehlgdjj/image/upload",
        { method: "POST", body: formData },
      );
      const data = await response.json();
      if (data.secure_url) {
        setImageUrl(data.secure_url);
      } else {
        setError("Erro ao fazer upload da imagem.");
      }
    } catch {
      setError("Erro ao fazer upload da imagem.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit() {
    setError("");
    try {
      if (editing) {
        await api.put(`/products/${editing.id}`, {
          name,
          description,
          price: parseFloat(price),
          stock: parseInt(stock),
          imageUrl,
        });
        setMessage("Produto atualizado!");
      } else {
        await api.post(`/categories/${categoryId}/products`, {
          name,
          description,
          price: parseFloat(price),
          stock: parseInt(stock),
          imageUrl,
        });
        setMessage("Produto criado!");
      }
      const response = await api.get("/products");
      setProducts(response.data);
      setShowForm(false);
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Erro ao salvar produto.");
    }
  }

  async function handleDelete(productId: string) {
    if (!confirm("Tem certeza que deseja deletar este produto?")) return;
    try {
      await api.delete(`/products/${productId}`);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      setMessage("Produto deletado!");
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setError("Erro ao deletar produto.");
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
          Gerenciar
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
          Produtos
        </h1>
        <div
          className="w-16 h-px mx-auto mb-10"
          style={{ background: "#c9a96e" }}
        />

        {message && (
          <p className="text-center text-sm mb-6" style={{ color: "#4ade80" }}>
            {message}
          </p>
        )}
        {error && (
          <p className="text-center text-sm mb-6" style={{ color: "#f87171" }}>
            {error}
          </p>
        )}

        <div className="flex justify-end mb-6">
          <button
            onClick={openCreate}
            className="px-8 py-3 text-xs tracking-widest uppercase transition-all hover:opacity-80 cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #c9a96e, #b8862a)",
              color: "#0e1421",
              letterSpacing: "0.2em",
            }}
          >
            + Novo Produto
          </button>
        </div>

        {showForm && (
          <div
            className="p-8 mb-8"
            style={{
              border: "1px solid rgba(201,169,110,0.3)",
              background: "rgba(14,20,33,0.8)",
            }}
          >
            <h2
              className="text-sm tracking-widest uppercase mb-6"
              style={{ color: "#c9a96e", letterSpacing: "0.2em" }}
            >
              {editing ? "Editar Produto" : "Novo Produto"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  className="text-xs tracking-widest uppercase mb-2 block"
                  style={{ color: "rgba(245,240,232,0.5)" }}
                >
                  Nome
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 text-sm outline-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(201,169,110,0.3)",
                    color: "#f5f0e8",
                  }}
                />
              </div>

              <div>
                <label
                  className="text-xs tracking-widest uppercase mb-2 block"
                  style={{ color: "rgba(245,240,232,0.5)" }}
                >
                  Categoria
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-4 py-3 text-sm outline-none"
                  style={{
                    background: "#0e1421",
                    border: "1px solid rgba(201,169,110,0.3)",
                    color: "#f5f0e8",
                  }}
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className="text-xs tracking-widest uppercase mb-2 block"
                  style={{ color: "rgba(245,240,232,0.5)" }}
                >
                  Preço (R$)
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-3 text-sm outline-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(201,169,110,0.3)",
                    color: "#f5f0e8",
                  }}
                />
              </div>

              <div>
                <label
                  className="text-xs tracking-widest uppercase mb-2 block"
                  style={{ color: "rgba(245,240,232,0.5)" }}
                >
                  Estoque
                </label>
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full px-4 py-3 text-sm outline-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(201,169,110,0.3)",
                    color: "#f5f0e8",
                  }}
                />
              </div>

              <div className="md:col-span-2">
                <label
                  className="text-xs tracking-widest uppercase mb-2 block"
                  style={{ color: "rgba(245,240,232,0.5)" }}
                >
                  Imagem do Produto
                </label>

                <div className="flex gap-2 mb-3">
                  {["url", "upload"].map((mode) => (
                    <button
                      key={mode}
                      onClick={() => {
                        setImageMode(mode as "url" | "upload");
                        setImageUrl("");
                      }}
                      className="px-4 py-2 text-xs tracking-widest uppercase transition-all cursor-pointer"
                      style={{
                        background:
                          imageMode === mode
                            ? "linear-gradient(135deg, #c9a96e, #b8862a)"
                            : "transparent",
                        color: imageMode === mode ? "#0e1421" : "#c9a96e",
                        border: "1px solid rgba(201,169,110,0.3)",
                      }}
                    >
                      {mode === "url" ? "URL" : "Galeria / Câmera"}
                    </button>
                  ))}
                </div>

                {imageMode === "url" ? (
                  <input
                    type="text"
                    placeholder="https://exemplo.com/imagem.jpg"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full px-4 py-3 text-sm outline-none"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(201,169,110,0.3)",
                      color: "#f5f0e8",
                    }}
                  />
                ) : (
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      disabled={uploading}
                      className="w-full px-4 py-3 text-sm outline-none cursor-pointer"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(201,169,110,0.3)",
                        color: "#f5f0e8",
                        opacity: uploading ? 0.5 : 1,
                      }}
                    />
                    {uploading && (
                      <p
                        className="text-xs mt-2 tracking-widest"
                        style={{ color: "#c9a96e" }}
                      >
                       Fazendo upload...
                      </p>
                    )}
                    {imageUrl && !uploading && (
                      <p
                        className="text-xs mt-2 tracking-widest"
                        style={{ color: "#4ade80" }}
                      >
                        ✓ Upload concluído!
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="md:col-span-2">
                <label
                  className="text-xs tracking-widest uppercase mb-2 block"
                  style={{ color: "rgba(245,240,232,0.5)" }}
                >
                  Descrição
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 text-sm outline-none resize-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(201,169,110,0.3)",
                    color: "#f5f0e8",
                  }}
                />
              </div>
            </div>

            {imageUrl && (
              <div className="mb-4">
                <p
                  className="text-xs tracking-widest uppercase mb-2"
                  style={{ color: "rgba(245,240,232,0.5)" }}
                >
                  Preview
                </p>
                <img
                  src={imageUrl}
                  alt="preview"
                  className="h-32 object-cover"
                  style={{ border: "1px solid rgba(201,169,110,0.2)" }}
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              </div>
            )}

            <div className="flex gap-4 mt-2">
              <button
                onClick={handleSubmit}
                disabled={uploading}
                className="px-8 py-3 text-xs tracking-widest uppercase transition-all hover:opacity-80 cursor-pointer disabled:opacity-50"
                style={{
                  background: "linear-gradient(135deg, #c9a96e, #b8862a)",
                  color: "#0e1421",
                  letterSpacing: "0.2em",
                }}
              >
                {editing ? "Salvar Alterações" : "Criar Produto"}
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="px-8 py-3 text-xs tracking-widest uppercase transition-all hover:opacity-70 cursor-pointer"
                style={{
                  border: "1px solid rgba(201,169,110,0.3)",
                  color: "#c9a96e",
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {products.length === 0 ? (
          <div
            className="text-center py-20"
            style={{ border: "1px solid rgba(201,169,110,0.2)" }}
          >
            <p className="text-sm" style={{ color: "rgba(245,240,232,0.5)" }}>
              Nenhum produto cadastrado ainda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden"
                style={{
                  border: "1px solid rgba(201,169,110,0.2)",
                  background: "rgba(14,20,33,0.8)",
                }}
              >
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-40 object-cover"
                    style={{ filter: "brightness(0.85)" }}
                  />
                ) : (
                  <div
                    className="w-full h-40 flex items-center justify-center"
                    style={{ background: "rgba(201,169,110,0.05)" }}
                  >
                    <span
                      className="text-xs tracking-widest"
                      style={{ color: "rgba(201,169,110,0.3)" }}
                    >
                      Sem imagem
                    </span>
                  </div>
                )}

                <div className="p-4">
                  <p
                    className="text-sm font-medium mb-1"
                    style={{ color: "#f5f0e8" }}
                  >
                    {product.name}
                  </p>
                  {product.description && (
                    <p
                      className="text-xs mb-2 line-clamp-1"
                      style={{ color: "rgba(245,240,232,0.4)" }}
                    >
                      {product.description}
                    </p>
                  )}
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-sm" style={{ color: "#c9a96e" }}>
                      R$ {product.price.toFixed(2)}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "rgba(245,240,232,0.4)" }}
                    >
                      Estoque: {product.stock}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => openEdit(product)}
                      className="flex-1 py-2 text-xs tracking-widest uppercase transition-all hover:opacity-80 cursor-pointer"
                      style={{
                        border: "1px solid rgba(201,169,110,0.3)",
                        color: "#c9a96e",
                      }}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex-1 py-2 text-xs tracking-widest uppercase transition-all hover:opacity-80 cursor-pointer"
                      style={{
                        border: "1px solid rgba(248,113,113,0.3)",
                        color: "#f87171",
                      }}
                    >
                      Deletar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
