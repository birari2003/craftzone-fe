import { BASE_URL } from '../utils/urls';
import { getToken } from './authService';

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
  // TODO: Replace with actual backend endpoint
  // const response = await fetch(`${BASE_URL}/orders`, {
  //   headers: { 'Authorization': `Bearer ${getToken()}` },
  // });
  // if (!response.ok) throw new Error('Failed to fetch orders');
  // return await response.json();

  return [];
}

export async function placeOrder(items: { productId: string; qty: number; customization?: any }[]): Promise<Order> {
  // TODO: Replace with actual backend endpoint
  throw new Error('Orders not yet implemented on backend');
}
