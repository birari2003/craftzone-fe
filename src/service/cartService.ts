import { API_URLS } from '../utils/urls';
import { apiRequest } from './apiClient';
import type { ProductImage } from './productService';

export interface CartItemProduct {
  id: number;
  name: string;
  slug: string;
  basePrice: string;
  discountedPrice: string | null;
  isOnOffer: boolean;
  stockQuantity: number;
  productStatus: string;
  sellerId: number;
  images: ProductImage[];
  seller: { id: number; name: string };
}

export interface CartItemVariant {
  id: number;
  variantType: string;
  variantValue: string;
  stockQuantity: number;
  priceDelta: string;
}

export interface CartItem {
  id: number;
  cartId: number;
  productId: number;
  productVariantId: number | null;
  quantity: number;
  priceSnapshot: string;
  lineTotal: number;
  product: CartItemProduct;
  variant: CartItemVariant | null;
}

export interface Cart {
  id: number;
  userId: number;
  items: CartItem[];
  subtotal: number;
}

export async function fetchCart(): Promise<Cart> {
  return apiRequest<Cart>(API_URLS.cart);
}

export async function addCartItem(input: {
  productId: number;
  productVariantId?: number;
  quantity?: number;
}): Promise<Cart> {
  return apiRequest<Cart>(API_URLS.cartItems, { method: 'POST', body: input });
}

export async function updateCartItem(id: number, quantity: number): Promise<Cart> {
  return apiRequest<Cart>(API_URLS.cartItemById(id), { method: 'PUT', body: { quantity } });
}

export async function removeCartItem(id: number): Promise<Cart> {
  return apiRequest<Cart>(API_URLS.cartItemById(id), { method: 'DELETE' });
}

export async function clearCart(): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(API_URLS.cart, { method: 'DELETE' });
}
