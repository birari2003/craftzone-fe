import { API_URLS } from '../utils/urls';
import { apiRequest } from './apiClient';

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  productVariantId: number | null;
  productNameSnapshot: string;
  variantValueSnapshot: string | null;
  priceSnapshot: string;
  quantity: number;
  lineTotal: string;
}

export interface Payment {
  id: number;
  orderId: number;
  method: 'online' | 'cod';
  status: 'pending' | 'submitted' | 'confirmed' | 'rejected';
  screenshotUrl: string | null;
  sellerNote: string | null;
  confirmedAt: string | null;
}

export type OrderStatus = 'placed' | 'payment_confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: number;
  orderNumber: string;
  customerId: number;
  sellerId: number;
  addressId: number;
  shipFullName: string;
  shipPhone: string;
  shipLine1: string;
  shipLine2: string | null;
  shipCity: string;
  shipState: string;
  shipPincode: string;
  subtotal: string;
  shippingCharge: string;
  discountAmount: string;
  totalAmount: string;
  paymentMethod: 'online' | 'cod';
  orderStatus: OrderStatus;
  cancelReason: string | null;
  placedAt: string;
  items: OrderItem[];
  payment: Payment;
  seller: { id: number; name: string; email: string };
  customer: { id: number; name: string; email: string; phone: string | null };
}

// Splits the customer's cart into one order per seller and clears the cart.
// couponCode (optional) is applied independently to every seller-group order by the
// backend; groups where it doesn't qualify (wrong seller-scope, below minimum, etc.)
// are silently skipped rather than erroring the whole checkout.
export async function placeOrder(
  addressId: number,
  paymentMethod: 'online' | 'cod',
  couponCode?: string
): Promise<Order[]> {
  return apiRequest<Order[]>(API_URLS.orders, {
    method: 'POST',
    body: { addressId, paymentMethod, ...(couponCode ? { couponCode } : {}) },
  });
}

export async function fetchOrders(): Promise<Order[]> {
  return apiRequest<Order[]>(API_URLS.orders);
}

export async function fetchOrderById(id: number): Promise<Order> {
  return apiRequest<Order>(API_URLS.orderById(id));
}

export async function cancelOrder(id: number, reason?: string): Promise<Order> {
  return apiRequest<Order>(API_URLS.orderCancel(id), { method: 'PUT', body: { reason } });
}

// Compulsory screenshot upload for an 'online' order.
export async function submitPaymentScreenshot(orderId: number, file: File): Promise<Payment> {
  const formData = new FormData();
  formData.append('screenshot', file);
  return apiRequest<Payment>(API_URLS.orderPayment(orderId), { method: 'POST', body: formData });
}

export async function checkShippingServiceability(
  sellerId: number,
  state: string,
  pincode?: string,
): Promise<{ serviceable: boolean }> {
  return apiRequest<{ serviceable: boolean }>(API_URLS.shippingAreaCheck, {
    method: 'POST',
    body: { sellerId, state, pincode },
    token: null,
  });
}
