import { API_URLS } from '../utils/urls';
import { apiRequest } from './apiClient';
import type { Product } from './productService';

export interface WishlistItem {
  id: number;
  userId: number;
  productId: number;
  createdAt: string;
  product: Product;
}

export async function fetchWishlist(): Promise<WishlistItem[]> {
  return apiRequest<WishlistItem[]>(API_URLS.wishlist);
}

export async function addToWishlist(productId: number): Promise<WishlistItem> {
  return apiRequest<WishlistItem>(API_URLS.wishlist, { method: 'POST', body: { productId } });
}

export async function removeFromWishlist(id: number): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(API_URLS.wishlistById(id), { method: 'DELETE' });
}
