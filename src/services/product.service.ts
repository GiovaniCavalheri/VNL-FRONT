import { api } from "./api";
import type { Product } from "../types";

export async function getProducts(categoryId?: string) {
  const response = await api.get("/products", {
    params: { categoryId },
  });
  return response.data as Product[];
}