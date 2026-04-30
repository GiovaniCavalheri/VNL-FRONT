export interface User {
  id: string
  name: string
  email: string
  role: 'CUSTOMER' | 'ADMIN'
  createdAt: string
}

export interface Product {
  id: string
  name: string
  description?: string
  price: number
  stock: number
  imageUrl?: string
  categoryId: string
}

export interface Category {
  id: string
  name: string
}

export interface CartItem {
  id: string
  productId: string
  quantity: number
  price: number
}

export interface Cart {
  id: string
  userId: string
  state: 'ATIVO' | 'FINALIZADO'
  items: CartItem[]
}

export interface Order {
  id: string
  userId: string
  status: 'PENDENTE' | 'CONFIRMADO' | 'ENVIADO' | 'ENTREGUE' | 'CANCELADO'
  total: number
  items: CartItem[]
  whatsappLink: string
  createdAt: string
}

export interface CartItem {
  id: string
  productId: string
  quantity: number
  price: number
  product?: {
    name: string
    imageUrl?: string
  }
}