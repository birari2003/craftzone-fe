import { API_URLS } from '../utils/urls';
import { apiRequest, isMissingEndpointError } from './apiClient';

export interface Order {
  id: string;
  date: string;
  status: string;
  total: number;
  items: OrderItem[];
}

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

export async function fetchOrders(): Promise<Order[]> {
  try {
    return await apiRequest<Order[]>(API_URLS.orders);
  } catch (error) {
    if (isMissingEndpointError(error)) return [];
    throw error;
  }
}

export async function placeOrder(items: { productId: string; qty: number; customization?: any }[]): Promise<Order> {
  return apiRequest<Order>(API_URLS.orders, {
    method: 'POST',
    body: { items },
  });
}
